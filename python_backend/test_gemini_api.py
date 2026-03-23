#!/usr/bin/env python3
"""
Test script for Gemini Chatbot Integration
Tests the chatbot API endpoint
"""

import requests
import json

def test_chatbot():
    """Test the chatbot endpoint"""
    
    # Backend URL
    backend_url = "http://localhost:1500/api/chatbot/chat"
    
    # Test messages
    test_messages = [
        "What are the best fantasy books?",
        "Recommend a book for beginners",
        "Tell me about Indian literature",
        "What's your favorite book genre?"
    ]
    
    print("=" * 60)
    print("🤖 GEMINI CHATBOT INTEGRATION TEST")
    print("=" * 60)
    print()
    
    for i, message in enumerate(test_messages, 1):
        print(f"Test {i}: Sending message...")
        print(f"Message: {message}")
        print("-" * 60)
        
        try:
            # Prepare request
            payload = {
                "message": message,
                "userId": "test_user_001"
            }
            
            headers = {
                "Content-Type": "application/json"
            }
            
            # Send request
            response = requests.post(
                backend_url,
                json=payload,
                headers=headers,
                timeout=30
            )
            
            # Check response
            if response.status_code == 200:
                data = response.json()
                print("✅ Status: Success")
                print(f"Response: {data.get('message', 'No message')[:150]}...")
            else:
                print(f"❌ Status Code: {response.status_code}")
                print(f"Error: {response.text}")
        
        except requests.exceptions.ConnectionError:
            print("❌ Error: Cannot connect to backend")
            print("Make sure Flask server is running on http://localhost:1500")
        except Exception as e:
            print(f"❌ Error: {str(e)}")
        
        print()
    
    print("=" * 60)
    print("Test completed!")
    print("=" * 60)

if __name__ == "__main__":
    test_chatbot()
