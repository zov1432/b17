#!/usr/bin/env python3
"""
Test polls endpoint to check music inclusion
"""

import requests
import json

def test_polls_with_music():
    """Test that polls endpoint includes music information"""
    
    print("🎵 Testing polls endpoint with music...")
    
    base_url = "https://tiktok-ui-clone.preview.emergentagent.com/api"
    
    # First register and get token
    register_data = {
        "email": "musictest@example.com",
        "username": "musictest",
        "display_name": "Music Test User",
        "password": "password123"
    }
    
    try:
        # Register
        register_response = requests.post(f"{base_url}/auth/register", json=register_data, timeout=10)
        if register_response.status_code == 200:
            token_data = register_response.json()
            token = token_data['access_token']
            print("✅ Registration successful")
        else:
            # Try login if user exists
            login_data = {"email": "musictest@example.com", "password": "password123"}
            login_response = requests.post(f"{base_url}/auth/login", json=login_data, timeout=10)
            if login_response.status_code == 200:
                token_data = login_response.json()
                token = token_data['access_token']
                print("✅ Login successful")
            else:
                print(f"❌ Authentication failed: {login_response.text}")
                return
        
        # Get polls with authentication
        headers = {"Authorization": f"Bearer {token}"}
        polls_response = requests.get(f"{base_url}/polls?limit=5", headers=headers, timeout=10)
        
        print(f"Polls endpoint status: {polls_response.status_code}")
        
        if polls_response.status_code == 200:
            data = polls_response.json()
            
            # Check if data is a list or dict
            if isinstance(data, list):
                polls = data
            else:
                polls = data.get('polls', [])
            
            print(f"✅ Retrieved {len(polls)} polls")
            
            for i, poll in enumerate(polls):
                print(f"\n--- Poll {i+1}: {poll.get('title', 'No title')[:50]} ---")
                music = poll.get('music')
                
                if music:
                    print(f"✅ HAS MUSIC:")
                    print(f"   Title: {music.get('title')}")
                    print(f"   Artist: {music.get('artist')}")
                    print(f"   URL: {music.get('url')}")
                    print(f"   Category: {music.get('category')}")
                else:
                    print(f"❌ NO MUSIC INFORMATION")
                    print(f"   Poll fields: {list(poll.keys())}")
                    
        else:
            print(f"❌ Polls request failed: {polls_response.text}")
            
    except Exception as e:
        print(f"❌ Error: {e}")

if __name__ == "__main__":
    test_polls_with_music()