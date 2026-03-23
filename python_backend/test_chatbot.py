#!/usr/bin/env python3
"""
Test script to verify Gemini API integration with the chatbot
Run: python test_chatbot.py
"""

import requests
import json
import time

BASE_URL = "http://localhost:1500"

def test_chat_endpoint():
    """Test the main chat endpoint"""
    print("=" * 60)
    print("Testing Chat Endpoint")
    print("=" * 60)
    
    test_messages = [
        "What are the best fantasy books to read?",
        "Recommend some Indian authors",
        "Suggest self-help books for productivity",
        "Tell me about sci-fi novels"
    ]
    
    for message in test_messages:
        print(f"\n📝 User: {message}")
        
        try:
            response = requests.post(
                f"{BASE_URL}/api/chatbot/chat",
                json={
                    "message": message,
                    "userId": "test_user_123"
                },
                timeout=30
            )
            
            if response.status_code == 200:
                data = response.json()
                print(f"🤖 Bot: {data.get('message', 'No response')}")
                print(f"✅ Status: {data.get('status', 'unknown')}")
            else:
                print(f"❌ Error: {response.status_code}")
                print(f"   Response: {response.text}")
        
        except requests.exceptions.Timeout:
            print("❌ Error: Request timed out (API may be slow)")
        except requests.exceptions.ConnectionError:
            print("❌ Error: Cannot connect to backend")
            print("   Make sure the backend is running on http://localhost:1500")
        except Exception as e:
            print(f"❌ Error: {str(e)}")
        
        print("-" * 60)
        time.sleep(1)  # Wait between requests


def test_suggest_books_endpoint():
    """Test the book suggestions endpoint"""
    print("\n" + "=" * 60)
    print("Testing Book Suggestions Endpoint")
    print("=" * 60)
    
    test_cases = [
        {"genre": "fiction", "preference": "romantic with mystery"},
        {"genre": "non-fiction", "preference": "self-improvement"}
    ]
    
    for test_case in test_cases:
        print(f"\n📚 Genre: {test_case['genre']}")
        print(f"   Preference: {test_case['preference']}")
        
        try:
            response = requests.post(
                f"{BASE_URL}/api/chatbot/suggest-books",
                json=test_case,
                timeout=30
            )
            
            if response.status_code == 200:
                data = response.json()
                print(f"✅ Suggestions:\n{data.get('suggestions', 'No suggestions')}")
            else:
                print(f"❌ Error: {response.status_code}")
        
        except Exception as e:
            print(f"❌ Error: {str(e)}")
        
        print("-" * 60)


def test_health():
    """Test if backend is running"""
    print("=" * 60)
    print("Checking Backend Health")
    print("=" * 60)
    
    try:
        # Try to access a simple endpoint
        response = requests.get(f"{BASE_URL}/api/user/login", timeout=5)
        print("✅ Backend is running and accessible")
        return True
    except requests.exceptions.ConnectionError:
        print("❌ Cannot connect to backend")
        print(f"   Expected at: {BASE_URL}")
        print("   Make sure Flask app is running: python app.py")
        return False
    except Exception as e:
        print(f"⚠️  Backend health check error: {str(e)}")
        return True  # Might be other issues


if __name__ == "__main__":
    print("\n🤖 BookCMS Chatbot - Gemini API Test Suite\n")
    
    if test_health():
        print("\n")
        test_chat_endpoint()
        test_suggest_books_endpoint()
    
    print("\n" + "=" * 60)
    print("✅ Test completed!")
    print("=" * 60)
    print("\n📖 Open http://localhost:5173/chatbot to test the UI")
