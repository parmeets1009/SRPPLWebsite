#!/usr/bin/env python3
"""
Backend API Testing for Satindarpal Rubber Products B2B Platform
Tests all API endpoints for product catalog, filtering, RFQ system, and admin dashboard
"""

import requests
import json
import sys
from datetime import datetime

# Base URL from environment
BASE_URL = "https://rubber-ecommerce.preview.emergentagent.com/api"

def test_get_products():
    """Test GET /api/products - Get all products"""
    print("\n=== Testing GET /api/products ===")
    try:
        response = requests.get(f"{BASE_URL}/products", timeout=30)
        print(f"Status Code: {response.status_code}")
        
        if response.status_code == 200:
            data = response.json()
            print(f"Response structure: {list(data.keys())}")
            
            if data.get('success') and 'products' in data:
                products = data['products']
                print(f"✅ SUCCESS: Retrieved {len(products)} products")
                
                # Check if sample products are present
                product_names = [p.get('name', '') for p in products]
                expected_products = ['HPHT Packer Element', 'Gas Lift Valve', 'O-Ring Kit', 'Cementing Plug']
                found_products = [name for name in expected_products if any(exp in name for exp in product_names)]
                print(f"Sample products found: {len(found_products)}/{len(expected_products)}")
                
                # Check product structure
                if products:
                    sample_product = products[0]
                    required_fields = ['name', 'sku', 'category', 'industry', 'material', 'tempRange', 'pressureRating']
                    missing_fields = [field for field in required_fields if field not in sample_product]
                    if not missing_fields:
                        print("✅ Product structure is complete")
                    else:
                        print(f"⚠️ Missing fields in product: {missing_fields}")
                
                return True
            else:
                print(f"❌ FAILED: Invalid response structure - {data}")
                return False
        else:
            print(f"❌ FAILED: HTTP {response.status_code} - {response.text}")
            return False
            
    except Exception as e:
        print(f"❌ FAILED: Exception - {str(e)}")
        return False

def test_get_products_with_filters():
    """Test GET /api/products with various filters"""
    print("\n=== Testing GET /api/products with filters ===")
    
    filters_to_test = [
        ("industry", "Oil & Gas"),
        ("category", "Packer Elements"),
        ("material", "HNBR"),
        ("search", "packer")
    ]
    
    all_passed = True
    
    for filter_type, filter_value in filters_to_test:
        print(f"\n--- Testing {filter_type} filter: {filter_value} ---")
        try:
            params = {filter_type: filter_value}
            response = requests.get(f"{BASE_URL}/products", params=params, timeout=30)
            print(f"Status Code: {response.status_code}")
            
            if response.status_code == 200:
                data = response.json()
                if data.get('success') and 'products' in data:
                    products = data['products']
                    print(f"✅ SUCCESS: Filter '{filter_type}={filter_value}' returned {len(products)} products")
                    
                    # Verify filtering worked
                    if products and filter_type != 'search':
                        sample_product = products[0]
                        if filter_type == 'industry' and filter_value not in str(sample_product.get('industry', [])):
                            print(f"⚠️ WARNING: Filter may not be working correctly")
                        elif filter_type == 'category' and sample_product.get('category') != filter_value:
                            print(f"⚠️ WARNING: Filter may not be working correctly")
                        elif filter_type == 'material' and filter_value.lower() not in sample_product.get('material', '').lower():
                            print(f"⚠️ WARNING: Filter may not be working correctly")
                else:
                    print(f"❌ FAILED: Invalid response structure")
                    all_passed = False
            else:
                print(f"❌ FAILED: HTTP {response.status_code} - {response.text}")
                all_passed = False
                
        except Exception as e:
            print(f"❌ FAILED: Exception - {str(e)}")
            all_passed = False
    
    return all_passed

def test_get_filters():
    """Test GET /api/filters - Get filter options"""
    print("\n=== Testing GET /api/filters ===")
    try:
        response = requests.get(f"{BASE_URL}/filters", timeout=30)
        print(f"Status Code: {response.status_code}")
        
        if response.status_code == 200:
            data = response.json()
            print(f"Response structure: {list(data.keys())}")
            
            if data.get('success') and 'filters' in data:
                filters = data['filters']
                required_filters = ['industries', 'categories', 'materials']
                
                for filter_type in required_filters:
                    if filter_type in filters and isinstance(filters[filter_type], list):
                        print(f"✅ {filter_type}: {len(filters[filter_type])} options")
                        print(f"   Sample: {filters[filter_type][:3]}")
                    else:
                        print(f"❌ Missing or invalid {filter_type}")
                        return False
                
                print("✅ SUCCESS: All filter options retrieved correctly")
                return True
            else:
                print(f"❌ FAILED: Invalid response structure - {data}")
                return False
        else:
            print(f"❌ FAILED: HTTP {response.status_code} - {response.text}")
            return False
            
    except Exception as e:
        print(f"❌ FAILED: Exception - {str(e)}")
        return False

def test_get_stats():
    """Test GET /api/stats - Get dashboard statistics"""
    print("\n=== Testing GET /api/stats ===")
    try:
        response = requests.get(f"{BASE_URL}/stats", timeout=30)
        print(f"Status Code: {response.status_code}")
        
        if response.status_code == 200:
            data = response.json()
            print(f"Response structure: {list(data.keys())}")
            
            if data.get('success') and 'stats' in data:
                stats = data['stats']
                required_stats = ['totalProducts', 'totalQuotes', 'pendingQuotes']
                
                for stat_name in required_stats:
                    if stat_name in stats and isinstance(stats[stat_name], int):
                        print(f"✅ {stat_name}: {stats[stat_name]}")
                    else:
                        print(f"❌ Missing or invalid {stat_name}")
                        return False
                
                print("✅ SUCCESS: All dashboard statistics retrieved correctly")
                return True
            else:
                print(f"❌ FAILED: Invalid response structure - {data}")
                return False
        else:
            print(f"❌ FAILED: HTTP {response.status_code} - {response.text}")
            return False
            
    except Exception as e:
        print(f"❌ FAILED: Exception - {str(e)}")
        return False

def test_post_quotes():
    """Test POST /api/quotes - Submit RFQ"""
    print("\n=== Testing POST /api/quotes ===")
    
    # Test data as specified in the review request
    quote_data = {
        "productName": "HPHT Packer Element - HNBR Compound",
        "company": "Emergen Industries Ltd",
        "name": "Sarah Johnson",
        "email": "sarah.johnson@emergen.com",
        "phone": "+91-9876543210",
        "industry": "Oil & Gas",
        "application": "High-pressure downhole sealing in sour gas environment",
        "mediaType": "Crude oil with H2S content",
        "temperature": {"min": "-20", "max": "150"},
        "pressure": "10000",
        "quantity": "50 units",
        "deliveryDate": "2024-12-31",
        "additionalNotes": "Require NACE MR0175 compliance certification"
    }
    
    try:
        response = requests.post(
            f"{BASE_URL}/quotes", 
            json=quote_data,
            headers={'Content-Type': 'application/json'},
            timeout=30
        )
        print(f"Status Code: {response.status_code}")
        
        if response.status_code == 200:
            data = response.json()
            print(f"Response structure: {list(data.keys())}")
            
            if data.get('success') and 'quoteId' in data:
                quote_id = data['quoteId']
                print(f"✅ SUCCESS: Quote submitted with ID: {quote_id}")
                print(f"Message: {data.get('message', 'No message')}")
                return True, quote_id
            else:
                print(f"❌ FAILED: Invalid response structure - {data}")
                return False, None
        else:
            print(f"❌ FAILED: HTTP {response.status_code} - {response.text}")
            return False, None
            
    except Exception as e:
        print(f"❌ FAILED: Exception - {str(e)}")
        return False, None

def test_get_quotes():
    """Test GET /api/quotes - Get all quotes"""
    print("\n=== Testing GET /api/quotes ===")
    try:
        response = requests.get(f"{BASE_URL}/quotes", timeout=30)
        print(f"Status Code: {response.status_code}")
        
        if response.status_code == 200:
            data = response.json()
            print(f"Response structure: {list(data.keys())}")
            
            if data.get('success') and 'quotes' in data:
                quotes = data['quotes']
                print(f"✅ SUCCESS: Retrieved {len(quotes)} quotes")
                
                # Check quote structure if quotes exist
                if quotes:
                    sample_quote = quotes[0]
                    required_fields = ['productName', 'company', 'name', 'email', 'status', 'createdAt']
                    missing_fields = [field for field in required_fields if field not in sample_quote]
                    if not missing_fields:
                        print("✅ Quote structure is complete")
                    else:
                        print(f"⚠️ Missing fields in quote: {missing_fields}")
                
                return True
            else:
                print(f"❌ FAILED: Invalid response structure - {data}")
                return False
        else:
            print(f"❌ FAILED: HTTP {response.status_code} - {response.text}")
            return False
            
    except Exception as e:
        print(f"❌ FAILED: Exception - {str(e)}")
        return False

def main():
    """Run all backend API tests"""
    print("🚀 Starting Satindarpal Rubber Products B2B Platform Backend API Tests")
    print(f"Base URL: {BASE_URL}")
    print(f"Test started at: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
    
    test_results = {}
    
    # Run all tests
    test_results['get_products'] = test_get_products()
    test_results['get_products_filters'] = test_get_products_with_filters()
    test_results['get_filters'] = test_get_filters()
    test_results['get_stats'] = test_get_stats()
    test_results['post_quotes'], quote_id = test_post_quotes()
    test_results['get_quotes'] = test_get_quotes()
    
    # Summary
    print("\n" + "="*60)
    print("📊 TEST SUMMARY")
    print("="*60)
    
    passed_tests = sum(1 for result in test_results.values() if result)
    total_tests = len(test_results)
    
    for test_name, result in test_results.items():
        status = "✅ PASSED" if result else "❌ FAILED"
        print(f"{test_name.replace('_', ' ').title()}: {status}")
    
    print(f"\nOverall Result: {passed_tests}/{total_tests} tests passed")
    
    if passed_tests == total_tests:
        print("🎉 ALL TESTS PASSED! Backend API is working correctly.")
        return True
    else:
        print("⚠️ Some tests failed. Check the detailed output above.")
        return False

if __name__ == "__main__":
    success = main()
    sys.exit(0 if success else 1)