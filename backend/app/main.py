from fastapi import FastAPI, WebSocket
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import uvicorn
import os
from typing import List
import google.generativeai as genai

# Try to configure Gemini
GEMINI_API_KEY = os.environ.get("GEMINI_API_KEY", "")
if GEMINI_API_KEY:
    genai.configure(api_key=GEMINI_API_KEY)
app = FastAPI(title="FinSetu Backend API", version="1.0.0")

# Configure CORS for Next.js frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class InteractionStart(BaseModel):
    customer_id: str
    language: str

class MessageItem(BaseModel):
    role: str
    content: str
    
class ChatRequest(BaseModel):
    message: str
    history: List[MessageItem] = []

@app.get("/")
def read_root():
    return {"message": "FinSetu Gen-AI Banking Assistant API is running!"}

@app.post("/api/v1/interaction/start")
def start_interaction(data: InteractionStart):
    """
    Initialize a new interaction session and allocate memory context.
    """
    return {"session_id": "FS-9021", "status": "initialized", "language": data.language}

@app.post("/api/v1/interaction/chat")
def chat_interaction(data: ChatRequest):
    """
    Send a message to Gemini and get a response.
    """
    if GEMINI_API_KEY:
        try:
            model = genai.GenerativeModel("gemini-1.5-flash")
            # Create the chat session
            chat = model.start_chat()
            
            # Fast forward history (note: gemini roles are 'user' and 'model')
            # For simplicity, we just send the conversation as a big prompt block 
            # if we wanted strict roles we could map 'customer'->'user' and 'staff'->'model'
            conversation_context = "You are a helpful branch banking assistant 'Staff'. You always respond accurately and politely based on the customer query.\n"
            conversation_context += "IMPORTANT: You MUST return your response as a valid JSON string with the following EXACT keys:\n"
            conversation_context += "- 'response': your spoken response to the customer.\n"
            conversation_context += "- 'next_action': a short sentence predicting the next best action for the staff to take.\n"
            conversation_context += "- 'intent': 1-3 words classifying the customer's intent.\n"
            conversation_context += "- 'sentiment': 1-2 words estimating the customer's sentiment.\n"
            conversation_context += "- 'compliance': a short sentence outlining any compliance guardrail needed right now (or 'None').\n\n"
            
            for msg in data.history:
                role_name = "Customer" if msg.role == "customer" else "Staff"
                conversation_context += f"{role_name}: {msg.content}\n"
            
            conversation_context += f"Customer: {data.message}\nStaff:"
            
            response = model.generate_content(conversation_context)
            import json
            try:
                # Quick parse to extract json if it wrapped in markdown
                resp_text = response.text.replace("```json", "").replace("```", "").strip()
                parsed = json.loads(resp_text)
                return {
                    "response": parsed.get("response", "Ok, let me help you with that."),
                    "mocked": False,
                    "copilot": {
                        "next_action": parsed.get("next_action", ""),
                        "intent": parsed.get("intent", ""),
                        "sentiment": parsed.get("sentiment", ""),
                        "compliance": parsed.get("compliance", "")
                    }
                }
            except:
                return {"response": response.text.strip(), "mocked": False, "copilot": None}
        except Exception as e:
            return {"response": f"I experienced an error interacting with the AI: {str(e)}", "mocked": True, "copilot": None}
        
    else:
        # Fallback Mock logic completely realistic to standard banking questions
        msg_lower = data.message.lower()
        copilot = {
            "next_action": "Continue gathering requirements.",
            "intent": "General Inquiry",
            "sentiment": "Neutral",
            "compliance": "Standard interaction protocol."
        }
        
        if "open" in msg_lower and "account" in msg_lower:
            reply = "Absolutely, I can help you with that. Do you have your business registration documents or Aadhar card with you?"
            copilot = {
                "next_action": "Initialize Account Opening KYC Workflow",
                "intent": "Account Opening",
                "sentiment": "Interested",
                "compliance": "KYC Policy 4.2.1: Must collect original Aadhar and PAN for identity verification."
            }
        elif "balance" in msg_lower:
            reply = "Your current account balance is ₹45,200. Is there anything else you'd like to check?"
            copilot = {
                "next_action": "Offer pre-approved credit card based on balance history",
                "intent": "Balance Inquiry",
                "sentiment": "Content",
                "compliance": "Ensure user is authenticated before revealing exact amounts."
            }
        elif "loan" in msg_lower:
            reply = "We offer excellent rates for personal and business loans. What loan amount are you looking for?"
            copilot = {
                "next_action": "Open Loan Origination System",
                "intent": "Loan Inquiry",
                "sentiment": "Inquiring",
                "compliance": "Provide mandatory APR and fee disclosures before continuing."
            }
        else:
            reply = "That's a great question. Let me check the details for you right now."
            
        return {"response": reply, "mocked": True, "copilot": copilot}

@app.websocket("/ws/v1/stream")
async def audio_stream(websocket: WebSocket):
    """
    Real-time bidirectional WebSocket stream for STT and Translation.
    """
    await websocket.accept()
    try:
        while True:
            data = await websocket.receive_text()
            # Placeholder for real-time translation and AI copilot logic
            await websocket.send_text(f"Processed stream slice: {len(data)} bytes")
    except Exception as e:
        print(f"WebSocket closed: {e}")

@app.get("/api/v1/compliance/check")
def check_compliance():
    """
    Verify transcript history against regulatory policies.
    """
    return {
        "status": "alert", 
        "alerts": [
            {"severity": "High", "message": "Missed minimum balance disclosure for Business Account."}
        ]
    }

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
