#!/usr/bin/env python3
"""
Backend API Testing for AI Product Creation System
Tests all endpoints for Material Intelligence Database and AI-powered product generation
"""

import requests
import json
import time
import sys
from datetime import datetime

# Configuration
BASE_URL = "https://rubber-ecommerce.preview.emergentagent.com/api"
HEADERS = {"Content-Type": "application/json"}

def log_test(test_name, status, details=""):
    """Log test results with timestamp"""
    timestamp = datetime.now().strftime("%H:%M:%S")
    status_symbol = "✅" if status == "PASS" else "❌" if status == "FAIL" else "⚠️"
    print(f"[{timestamp}] {status_symbol} {test_name}")
    if details:
        print(f"    {details}")
    print()

def test_materials_list():
    """Test GET /api/materials - List all available materials"""
    try:
        response = requests.get(f"{BASE_URL}/materials", headers=HEADERS, timeout=10)
        
        if response.status_code != 200:
            log_test("GET /api/materials", "FAIL", f"Status: {response.status_code}")
            return False
            
        data = response.json()
        
        if not data.get('success'):
            log_test("GET /api/materials", "FAIL", f"API returned success=false: {data}")
            return False
            
        materials = data.get('materials', [])
        expected_materials = ['HNBR', 'NBR', 'FKM', 'EPDM', 'FFKM', 'Silicone', 'Neoprene', 'AFLAS']
        
        if len(materials) != 8:
            log_test("GET /api/materials", "FAIL", f"Expected 8 materials, got {len(materials)}")
            return False
            
        for material in expected_materials:
            if material not in materials:
                log_test("GET /api/materials", "FAIL", f"Missing material: {material}")
                return False
                
        log_test("GET /api/materials", "PASS", f"Successfully retrieved all 8 materials: {', '.join(materials)}")
        return True
        
    except Exception as e:
        log_test("GET /api/materials", "FAIL", f"Exception: {str(e)}")
        return False

def test_specific_material():
    """Test GET /api/materials/HNBR - Get specific material properties"""
    try:
        response = requests.get(f"{BASE_URL}/materials/HNBR", headers=HEADERS, timeout=10)
        
        if response.status_code != 200:
            log_test("GET /api/materials/HNBR", "FAIL", f"Status: {response.status_code}")
            return False
            
        data = response.json()
        
        if not data.get('success'):
            log_test("GET /api/materials/HNBR", "FAIL", f"API returned success=false: {data}")
            return False
            
        properties = data.get('properties', {})
        required_fields = ['fullName', 'tempRange', 'pressureRating', 'chemicalResistance', 'compliance', 'applications', 'features', 'limitations']
        
        missing_fields = []
        for field in required_fields:
            if field not in properties:
                missing_fields.append(field)
                
        if missing_fields:
            log_test("GET /api/materials/HNBR", "FAIL", f"Missing fields: {', '.join(missing_fields)}")
            return False
            
        # Verify specific HNBR properties
        if properties['fullName'] != 'Hydrogenated Nitrile Butadiene Rubber':
            log_test("GET /api/materials/HNBR", "FAIL", f"Incorrect fullName: {properties['fullName']}")
            return False
            
        if not isinstance(properties['chemicalResistance'], list) or len(properties['chemicalResistance']) < 4:
            log_test("GET /api/materials/HNBR", "FAIL", f"Invalid chemicalResistance array: {properties['chemicalResistance']}")
            return False
            
        log_test("GET /api/materials/HNBR", "PASS", f"Complete HNBR properties retrieved - Temp: {properties['tempRange']['min']}°C to {properties['tempRange']['max']}°C, Pressure: {properties['pressureRating']['typical']} psi")
        return True
        
    except Exception as e:
        log_test("GET /api/materials/HNBR", "FAIL", f"Exception: {str(e)}")
        return False

def test_categories_list():
    """Test GET /api/categories - List all product categories"""
    try:
        response = requests.get(f"{BASE_URL}/categories", headers=HEADERS, timeout=10)
        
        if response.status_code != 200:
            log_test("GET /api/categories", "FAIL", f"Status: {response.status_code}")
            return False
            
        data = response.json()
        
        if not data.get('success'):
            log_test("GET /api/categories", "FAIL", f"API returned success=false: {data}")
            return False
            
        categories = data.get('categories', [])
        expected_categories = ['Packer Elements', 'O-Rings', 'Gaskets', 'Swab Cups', 'Cementing Plugs', 'Diaphragms', 'Wiper Rings', 'Gas Lift Valves', 'Specialized Components']
        
        if len(categories) != 9:
            log_test("GET /api/categories", "FAIL", f"Expected 9 categories, got {len(categories)}")
            return False
            
        for category in expected_categories:
            if category not in categories:
                log_test("GET /api/categories", "FAIL", f"Missing category: {category}")
                return False
                
        log_test("GET /api/categories", "PASS", f"Successfully retrieved all 9 categories: {', '.join(categories[:3])}...")
        return True
        
    except Exception as e:
        log_test("GET /api/categories", "FAIL", f"Exception: {str(e)}")
        return False

def test_ai_product_generation():
    """Test POST /api/products/ai-generate - AI product generation (CRITICAL TEST)"""
    try:
        payload = {
            "productName": "High Performance Seal Ring",
            "material": "NBR",
            "category": "O-Rings",
            "industry": "Automotive"
        }
        
        print(f"🤖 Starting AI generation (may take 2-3 seconds)...")
        start_time = time.time()
        
        response = requests.post(f"{BASE_URL}/products/ai-generate", 
                               json=payload, headers=HEADERS, timeout=30)
        
        generation_time = time.time() - start_time
        
        if response.status_code != 200:
            log_test("POST /api/products/ai-generate", "FAIL", f"Status: {response.status_code}, Response: {response.text}")
            return False
            
        data = response.json()
        
        if not data.get('success'):
            log_test("POST /api/products/ai-generate", "FAIL", f"API returned success=false: {data}")
            return False
            
        product = data.get('product', {})
        
        # Verify required fields
        required_fields = ['name', 'sku', 'slug', 'shortDescription', 'longDescription', 'applications', 'seoKeywords']
        missing_fields = []
        for field in required_fields:
            if field not in product or not product[field]:
                missing_fields.append(field)
                
        if missing_fields:
            log_test("POST /api/products/ai-generate", "FAIL", f"Missing or empty fields: {', '.join(missing_fields)}")
            return False
            
        # Verify SKU format (SPR-XX-XXX-XXXX)
        sku = product['sku']
        if not sku.startswith('SPR-') or len(sku.split('-')) != 4:
            log_test("POST /api/products/ai-generate", "FAIL", f"Invalid SKU format: {sku}")
            return False
            
        # Verify content quality
        short_desc = product['shortDescription']
        long_desc = product['longDescription']
        applications = product['applications']
        keywords = product['seoKeywords']
        
        if len(short_desc) > 150:
            log_test("POST /api/products/ai-generate", "FAIL", f"Short description too long: {len(short_desc)} chars")
            return False
            
        if len(long_desc) < 200:
            log_test("POST /api/products/ai-generate", "FAIL", f"Long description too short: {len(long_desc)} chars")
            return False
            
        if not isinstance(applications, list) or len(applications) < 3:
            log_test("POST /api/products/ai-generate", "FAIL", f"Invalid applications array: {applications}")
            return False
            
        if not isinstance(keywords, list) or len(keywords) < 8:
            log_test("POST /api/products/ai-generate", "FAIL", f"Invalid keywords array: {keywords}")
            return False
            
        # Verify material properties auto-filled
        if product['material'] != 'NBR':
            log_test("POST /api/products/ai-generate", "FAIL", f"Material not preserved: {product['material']}")
            return False
            
        if 'tempRange' not in product or 'pressureRating' not in product:
            log_test("POST /api/products/ai-generate", "FAIL", "Material properties not auto-filled")
            return False
            
        log_test("POST /api/products/ai-generate", "PASS", 
                f"AI generated product successfully in {generation_time:.1f}s - SKU: {sku}, Desc: {len(short_desc)} chars, Keywords: {len(keywords)}")
        return True
        
    except Exception as e:
        log_test("POST /api/products/ai-generate", "FAIL", f"Exception: {str(e)}")
        return False

def test_bulk_upload():
    """Test POST /api/products/bulk - Bulk upload for ERP"""
    try:
        payload = {
            "products": [
                {
                    "name": "Bulk Test Seal Ring 1",
                    "material": "NBR",
                    "category": "O-Rings",
                    "sku": "TEST-001",
                    "shortDescription": "Test seal ring for bulk upload",
                    "industry": ["Automotive"]
                },
                {
                    "name": "Bulk Test Gasket 2", 
                    "material": "HNBR",
                    "category": "Gaskets",
                    "sku": "TEST-002",
                    "shortDescription": "Test gasket for bulk upload",
                    "industry": ["Oil & Gas"]
                }
            ]
        }
        
        response = requests.post(f"{BASE_URL}/products/bulk", 
                               json=payload, headers=HEADERS, timeout=15)
        
        if response.status_code != 200:
            log_test("POST /api/products/bulk", "FAIL", f"Status: {response.status_code}, Response: {response.text}")
            return False
            
        data = response.json()
        
        if not data.get('success'):
            log_test("POST /api/products/bulk", "FAIL", f"API returned success=false: {data}")
            return False
            
        inserted_count = data.get('insertedCount', 0)
        inserted_ids = data.get('insertedIds', {})
        
        if inserted_count != 2:
            log_test("POST /api/products/bulk", "FAIL", f"Expected 2 products inserted, got {inserted_count}")
            return False
            
        if len(inserted_ids) != 2:
            log_test("POST /api/products/bulk", "FAIL", f"Expected 2 inserted IDs, got {len(inserted_ids)}")
            return False
            
        log_test("POST /api/products/bulk", "PASS", f"Successfully uploaded {inserted_count} products via bulk API")
        return True
        
    except Exception as e:
        log_test("POST /api/products/bulk", "FAIL", f"Exception: {str(e)}")
        return False

def test_api_documentation():
    """Test GET /api/api-docs - API documentation"""
    try:
        response = requests.get(f"{BASE_URL}/api-docs", headers=HEADERS, timeout=10)
        
        if response.status_code != 200:
            log_test("GET /api/api-docs", "FAIL", f"Status: {response.status_code}")
            return False
            
        data = response.json()
        
        if not data.get('success'):
            log_test("GET /api/api-docs", "FAIL", f"API returned success=false: {data}")
            return False
            
        documentation = data.get('documentation', {})
        
        required_sections = ['title', 'version', 'baseUrl', 'endpoints', 'examples']
        missing_sections = []
        for section in required_sections:
            if section not in documentation:
                missing_sections.append(section)
                
        if missing_sections:
            log_test("GET /api/api-docs", "FAIL", f"Missing documentation sections: {', '.join(missing_sections)}")
            return False
            
        # Verify endpoints section has required categories
        endpoints = documentation.get('endpoints', {})
        required_endpoint_categories = ['products', 'materials', 'categories']
        
        for category in required_endpoint_categories:
            if category not in endpoints:
                log_test("GET /api/api-docs", "FAIL", f"Missing endpoint category: {category}")
                return False
                
        # Verify examples section
        examples = documentation.get('examples', {})
        if 'aiGenerate' not in examples or 'bulkUpload' not in examples:
            log_test("GET /api/api-docs", "FAIL", "Missing required examples (aiGenerate, bulkUpload)")
            return False
            
        log_test("GET /api/api-docs", "PASS", f"Complete API documentation retrieved - Title: {documentation['title']}, Version: {documentation['version']}")
        return True
        
    except Exception as e:
        log_test("GET /api/api-docs", "FAIL", f"Exception: {str(e)}")
        return False

def main():
    """Run all AI Product Creation system tests"""
    print("=" * 80)
    print("🧪 AI PRODUCT CREATION SYSTEM - BACKEND API TESTING")
    print("=" * 80)
    print(f"Base URL: {BASE_URL}")
    print(f"Test Started: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
    print()
    
    # Test results tracking
    tests = [
        ("Material Database - List All Materials", test_materials_list),
        ("Material Database - Specific Material Properties", test_specific_material),
        ("Category Database - List All Categories", test_categories_list),
        ("AI Product Generation - CRITICAL TEST", test_ai_product_generation),
        ("Bulk Upload - ERP Integration", test_bulk_upload),
        ("API Documentation", test_api_documentation)
    ]
    
    passed = 0
    failed = 0
    
    for test_name, test_func in tests:
        print(f"🔄 Running: {test_name}")
        try:
            if test_func():
                passed += 1
            else:
                failed += 1
        except Exception as e:
            print(f"❌ CRITICAL ERROR in {test_name}: {str(e)}")
            failed += 1
        
        time.sleep(0.5)  # Brief pause between tests
    
    # Final Results
    print("=" * 80)
    print("📊 FINAL TEST RESULTS")
    print("=" * 80)
    print(f"✅ PASSED: {passed}")
    print(f"❌ FAILED: {failed}")
    print(f"📈 SUCCESS RATE: {(passed/(passed+failed)*100):.1f}%")
    print()
    
    if failed == 0:
        print("🎉 ALL TESTS PASSED! AI Product Creation system is working correctly.")
        print("✨ Material Intelligence Database: 8 materials with complete properties")
        print("🤖 AI Generation: Google Gemini 2.5 Flash integration working")
        print("📦 Bulk Upload: ERP-ready API functioning")
        print("📚 API Documentation: Complete and accessible")
    else:
        print(f"⚠️  {failed} test(s) failed. Please review the issues above.")
        
    print(f"\nTest Completed: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
    return failed == 0

if __name__ == "__main__":
    success = main()
    sys.exit(0 if success else 1)