import { MongoClient, ObjectId } from 'mongodb';
import { NextResponse } from 'next/server';
import { generateProductContent } from '@/lib/aiService';
import { getMaterialProperties, getCategoryProperties, getAllMaterials, getAllCategories } from '@/lib/materialDatabase';

let client;
let db;

async function connectDB() {
  if (db) return db;
  
  try {
    client = await MongoClient.connect(process.env.MONGO_URL);
    db = client.db('satindarpal_rubber');
    console.log('✅ MongoDB connected successfully');
    return db;
  } catch (error) {
    console.error('❌ MongoDB connection error:', error);
    throw error;
  }
}

// Initialize sample data
async function initializeData() {
  const db = await connectDB();
  const productsCount = await db.collection('products').countDocuments();
  
  if (productsCount === 0) {
    const sampleProducts = [
      {
        name: 'HPHT Packer Element - HNBR Compound',
        sku: 'SPR-PE-500-HNBR',
        slug: 'hpht-packer-element-hnbr-10000psi',
        category: 'Packer Elements',
        industry: ['Oil & Gas', 'Upstream'],
        shortDescription: 'High-pressure, high-temperature packer element for extreme downhole conditions',
        longDescription: 'Engineered for critical sealing applications in oil and gas exploration. Features HNBR compound with exceptional resistance to sour gas environments (H2S, CO2). Designed for permanent and retrievable packer systems.',
        material: 'HNBR',
        hardness: '85 Shore A',
        tempRange: { min: -40, max: 150, unit: '°C' },
        pressureRating: { value: 10000, unit: 'psi' },
        chemicalResistance: ['H2S', 'CO2', 'Crude Oil', 'Natural Gas', 'Amines'],
        compliance: ['API', 'NACE MR0175', 'ISO 23936'],
        images: [
          'https://images.unsplash.com/photo-1591020330942-e9c3bce82096',
          'https://images.pexels.com/photos/3283430/pexels-photo-3283430.jpeg'
        ],
        featured: true,
        price: 'Request Quote',
        applications: ['Downhole Completion', 'Well Intervention', 'Cementing Operations'],
        dimensions: 'Custom sizes available',
        createdAt: new Date()
      },
      {
        name: 'Gas Lift Valve Rubber Components - Viton FKM',
        sku: 'SPR-GLV-300-FKM',
        slug: 'gas-lift-valve-viton-fkm',
        category: 'Specialized Components',
        industry: ['Oil & Gas', 'Upstream'],
        shortDescription: 'Premium Viton FKM seals for gas lift valve assemblies with superior chemical resistance',
        longDescription: 'Critical sealing components for gas lift systems. Manufactured from high-grade Viton FKM elastomer providing excellent resistance to high temperatures and aggressive chemicals. Precision-molded for consistent performance.',
        material: 'Viton (FKM)',
        hardness: '75 Shore A',
        tempRange: { min: -20, max: 200, unit: '°C' },
        pressureRating: { value: 5000, unit: 'psi' },
        chemicalResistance: ['Hydrocarbons', 'H2S', 'CO2', 'Acids', 'Solvents'],
        compliance: ['API', 'ISO 9001:2015'],
        images: [
          'https://images.unsplash.com/photo-1542274368-443d694d79aa',
          'https://images.unsplash.com/photo-1591020330942-e9c3bce82096'
        ],
        featured: true,
        price: 'Request Quote',
        applications: ['Gas Lift Systems', 'Artificial Lift', 'Production Optimization'],
        dimensions: 'Standard & Custom',
        createdAt: new Date()
      },
      {
        name: 'O-Ring Kit - NBR - AS568 Standard',
        sku: 'SPR-OR-100-NBR',
        slug: 'o-ring-kit-nbr-as568',
        category: 'O-Rings',
        industry: ['Automotive', 'Petrochemical', 'Heavy Manufacturing'],
        shortDescription: 'Comprehensive NBR O-ring assortment compliant with AS568 standard specifications',
        longDescription: 'Industrial-grade Nitrile (NBR) O-rings manufactured to AS568 dimensional standards. Ideal for general-purpose sealing in hydraulic, pneumatic, and fluid control applications. Available in dash numbers -001 to -475.',
        material: 'NBR (Nitrile)',
        hardness: '70 Shore A',
        tempRange: { min: -40, max: 100, unit: '°C' },
        pressureRating: { value: 3000, unit: 'psi' },
        chemicalResistance: ['Petroleum Oils', 'Hydraulic Fluids', 'Water', 'Aliphatic Hydrocarbons'],
        compliance: ['AS568', 'ISO 3601', 'ASTM D2000'],
        images: [
          'https://images.unsplash.com/photo-1591020330942-e9c3bce82096',
          'https://images.pexels.com/photos/3283430/pexels-photo-3283430.jpeg'
        ],
        featured: true,
        price: 'Request Quote',
        applications: ['Hydraulic Cylinders', 'Valve Seals', 'Pump Seals', 'General Industry'],
        dimensions: 'AS568-001 to AS568-475',
        createdAt: new Date()
      },
      {
        name: 'Cementing Plug - Top & Bottom',
        sku: 'SPR-CP-200-HNBR',
        slug: 'cementing-plug-top-bottom',
        category: 'Cementing Plugs',
        industry: ['Oil & Gas', 'Cementing'],
        shortDescription: 'Precision-molded cementing plugs for primary and remedial cementing operations',
        longDescription: 'High-performance cementing plugs designed for efficient cement displacement in casing operations. Features robust rubber construction with reinforced fins for reliable wiping action. Available in multiple casing sizes.',
        material: 'HNBR / Natural Rubber Blend',
        hardness: '80 Shore A',
        tempRange: { min: -10, max: 120, unit: '°C' },
        pressureRating: { value: 5000, unit: 'psi' },
        chemicalResistance: ['Cement Slurry', 'Drilling Mud', 'Spacer Fluids'],
        compliance: ['API 10D', 'ISO 9001:2015'],
        images: [
          'https://images.pexels.com/photos/3283430/pexels-photo-3283430.jpeg',
          'https://images.unsplash.com/photo-1542274368-443d694d79aa'
        ],
        featured: false,
        price: 'Request Quote',
        applications: ['Primary Cementing', 'Remedial Cementing', 'Plug & Abandon'],
        dimensions: '4-1/2" to 13-3/8" casing sizes',
        createdAt: new Date()
      },
      {
        name: 'Swab Cups - Bonded Fabric Reinforced',
        sku: 'SPR-SC-400-NR',
        slug: 'swab-cups-bonded-fabric',
        category: 'Swab Cups',
        industry: ['Oil & Gas', 'Upstream'],
        shortDescription: 'Durable fabric-reinforced swab cups for wellbore cleaning and fluid removal',
        longDescription: 'Heavy-duty swab cups featuring fabric-reinforced construction bonded to natural rubber. Designed for effective wellbore cleaning, fluid displacement, and well servicing operations. Excellent abrasion resistance.',
        material: 'Natural Rubber (NR) with Fabric',
        hardness: '70 Shore A',
        tempRange: { min: -20, max: 90, unit: '°C' },
        pressureRating: { value: 3000, unit: 'psi' },
        chemicalResistance: ['Water-based fluids', 'Drilling Mud', 'Completion Fluids'],
        compliance: ['API', 'ISO 9001:2015'],
        images: [
          'https://images.unsplash.com/photo-1591020330942-e9c3bce82096',
          'https://images.pexels.com/photos/3283430/pexels-photo-3283430.jpeg'
        ],
        featured: false,
        price: 'Request Quote',
        applications: ['Well Swabbing', 'Fluid Recovery', 'Wellbore Cleaning'],
        dimensions: '2-3/8" to 7" tubing sizes',
        createdAt: new Date()
      },
      {
        name: 'Custom Molded Diaphragms - EPDM',
        sku: 'SPR-DIA-600-EPDM',
        slug: 'custom-molded-diaphragms-epdm',
        category: 'Diaphragms',
        industry: ['Automotive', 'Petrochemical'],
        shortDescription: 'Precision-molded EPDM diaphragms for valve and pump applications',
        longDescription: 'Custom-engineered diaphragms manufactured from premium EPDM compound. Excellent resistance to water, steam, and polar fluids. Fabric-reinforced options available for high-pressure applications.',
        material: 'EPDM',
        hardness: '60 Shore A',
        tempRange: { min: -50, max: 130, unit: '°C' },
        pressureRating: { value: 2000, unit: 'psi' },
        chemicalResistance: ['Water', 'Steam', 'Phosphate Esters', 'Ketones', 'Alcohols'],
        compliance: ['FDA CFR 21', 'ISO 9001:2015', 'REACH'],
        images: [
          'https://images.pexels.com/photos/3283430/pexels-photo-3283430.jpeg',
          'https://images.unsplash.com/photo-1542274368-443d694d79aa'
        ],
        featured: false,
        price: 'Request Quote',
        applications: ['Diaphragm Valves', 'Metering Pumps', 'Pneumatic Actuators'],
        dimensions: 'Custom sizes per drawing',
        createdAt: new Date()
      }
    ];
    
    await db.collection('products').insertMany(sampleProducts);
    console.log('✅ Sample products initialized');
  }
}

// API Routes Handler
export async function GET(request) {
  try {
    const db = await connectDB();
    await initializeData();
    
    const { pathname, searchParams } = new URL(request.url);
    const path = pathname.replace('/api/', '');

    // GET /api/products - Get all products with filtering
    if (path === 'products' || path === '') {
      const industry = searchParams.get('industry');
      const category = searchParams.get('category');
      const material = searchParams.get('material');
      const search = searchParams.get('search');
      
      let query = {};
      
      if (industry) {
        query.industry = { $in: [industry] };
      }
      if (category) {
        query.category = category;
      }
      if (material) {
        query.material = { $regex: material, $options: 'i' };
      }
      if (search) {
        query.$or = [
          { name: { $regex: search, $options: 'i' } },
          { shortDescription: { $regex: search, $options: 'i' } },
          { sku: { $regex: search, $options: 'i' } }
        ];
      }
      
      const products = await db.collection('products')
        .find(query)
        .sort({ featured: -1, createdAt: -1 })
        .toArray();
      
      return NextResponse.json({ success: true, products });
    }

    // GET /api/products/:slug - Get single product
    if (path.startsWith('products/')) {
      const slug = path.split('/')[1];
      const product = await db.collection('products').findOne({ slug });
      
      if (!product) {
        return NextResponse.json({ success: false, error: 'Product not found' }, { status: 404 });
      }
      
      return NextResponse.json({ success: true, product });
    }

    // GET /api/quotes - Get all quotes
    if (path === 'quotes') {
      const quotes = await db.collection('quotes')
        .find({})
        .sort({ createdAt: -1 })
        .toArray();
      
      return NextResponse.json({ success: true, quotes });
    }

    // GET /api/filters - Get filter options
    if (path === 'filters') {
      const industries = await db.collection('products').distinct('industry');
      const categories = await db.collection('products').distinct('category');
      const materials = await db.collection('products').distinct('material');
      
      return NextResponse.json({
        success: true,
        filters: {
          industries: industries.flat(),
          categories,
          materials
        }
      });
    }

    // GET /api/stats - Get dashboard stats
    if (path === 'stats') {
      const totalProducts = await db.collection('products').countDocuments();
      const totalQuotes = await db.collection('quotes').countDocuments();
      const pendingQuotes = await db.collection('quotes').countDocuments({ status: 'pending' });
      
      return NextResponse.json({
        success: true,
        stats: {
          totalProducts,
          totalQuotes,
          pendingQuotes
        }
      });
    }

    // GET /api/materials - Get all materials from database
    if (path === 'materials') {
      const materials = getAllMaterials();
      return NextResponse.json({ success: true, materials });
    }

    // GET /api/materials/:material - Get specific material properties
    if (path.startsWith('materials/')) {
      const material = path.split('/')[1];
      const properties = getMaterialProperties(material);
      
      if (!properties) {
        return NextResponse.json({ success: false, error: 'Material not found' }, { status: 404 });
      }
      
      return NextResponse.json({ success: true, material, properties });
    }

    // GET /api/categories - Get all categories
    if (path === 'categories') {
      const categories = getAllCategories();
      return NextResponse.json({ success: true, categories });
    }

    // GET /api/api-docs - API Documentation
    if (path === 'api-docs') {
      const documentation = {
        title: 'Satindarpal Rubber Products API',
        version: '1.0.0',
        baseUrl: process.env.NEXT_PUBLIC_BASE_URL + '/api',
        authentication: 'API Key (Coming Soon)',
        endpoints: {
          products: {
            'GET /products': 'List all products with optional filters (industry, category, material, search)',
            'GET /products/:slug': 'Get single product by slug',
            'POST /products': 'Create new product',
            'POST /products/ai-generate': 'Generate product using AI (requires: productName, material, category, industry)',
            'POST /products/bulk': 'Bulk upload products (array of product objects)',
            'PUT /products/:id': 'Update product',
            'DELETE /products/:id': 'Delete product'\n          },\n          quotes: {\n            'GET /quotes': 'List all quote requests',\n            'POST /quotes': 'Submit new quote request',\n            'PUT /quotes/:id': 'Update quote status'\n          },\n          materials: {\n            'GET /materials': 'List all available materials',\n            'GET /materials/:material': 'Get material properties and specifications'\n          },\n          categories: {\n            'GET /categories': 'List all product categories'\n          },\n          filters: {\n            'GET /filters': 'Get available filter options'\n          },\n          stats: {\n            'GET /stats': 'Get dashboard statistics'\n          }\n        },\n        examples: {\n          aiGenerate: {\n            endpoint: 'POST /api/products/ai-generate',\n            payload: {\n              productName: 'High Pressure Seal Ring',\n              material: 'HNBR',\n              category: 'O-Rings',\n              industry: 'Oil & Gas',\n              customNotes: 'For extreme sour gas conditions'\n            }\n          },\n          bulkUpload: {\n            endpoint: 'POST /api/products/bulk',\n            payload: {\n              products: [\n                {\n                  name: 'Product 1',\n                  sku: 'SPR-001',\n                  material: 'NBR',\n                  category: 'O-Rings'\n                }\n              ]\n            }\n          }\n        }\n      };\n      \n      return NextResponse.json({ success: true, documentation });\n    }

    return NextResponse.json({ success: false, error: 'Route not found' }, { status: 404 });
    
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const db = await connectDB();
    const { pathname } = new URL(request.url);
    const path = pathname.replace('/api/', '');
    const body = await request.json();

    // POST /api/products/ai-generate - AI-powered product generation
    if (path === 'products/ai-generate') {
      const { productName, material, category, industry, customNotes, images } = body;
      
      if (!productName || !material || !category) {
        return NextResponse.json({ 
          success: false, 
          error: 'Missing required fields: productName, material, category' 
        }, { status: 400 });
      }
      
      try {
        // Generate product content using AI
        const generatedProduct = await generateProductContent({
          productName,
          material,
          category,
          industry: industry || 'Oil & Gas',
          customNotes
        });
        
        // Add images if provided
        if (images && images.length > 0) {
          generatedProduct.images = images;
        } else {
          // Default placeholder images
          generatedProduct.images = [\n            'https://images.unsplash.com/photo-1591020330942-e9c3bce82096',\n            'https://images.pexels.com/photos/3283430/pexels-photo-3283430.jpeg'\n          ];\n        }\n        \n        generatedProduct.createdAt = new Date();\n        \n        return NextResponse.json({\n          success: true,\n          message: 'Product generated successfully with AI',\n          product: generatedProduct\n        });\n      } catch (aiError) {\n        console.error('AI Generation Error:', aiError);\n        return NextResponse.json({ \n          success: false, \n          error: `AI generation failed: ${aiError.message}` \n        }, { status: 500 });\n      }\n    }

    // POST /api/products/bulk - Bulk product upload (for ERP integration)
    if (path === 'products/bulk') {
      const { products } = body;
      
      if (!products || !Array.isArray(products) || products.length === 0) {
        return NextResponse.json({ \n          success: false, \n          error: 'Invalid products array' \n        }, { status: 400 });\n      }\n      \n      // Add timestamps to all products\n      const productsWithTimestamps = products.map(p => ({\n        ...p,\n        createdAt: new Date()\n      }));\n      \n      const result = await db.collection('products').insertMany(productsWithTimestamps);\n      \n      return NextResponse.json({\n        success: true,\n        message: `${result.insertedCount} products uploaded successfully`,\n        insertedCount: result.insertedCount,\n        insertedIds: result.insertedIds\n      });\n    }

    // POST /api/quotes - Submit RFQ
    if (path === 'quotes') {
      const quote = {\n        ...body,\n        status: 'pending',\n        createdAt: new Date()\n      };\n      \n      const result = await db.collection('quotes').insertOne(quote);\n      \n      return NextResponse.json({\n        success: true,\n        message: 'Quote request submitted successfully',\n        quoteId: result.insertedId\n      });\n    }

    // POST /api/products - Add new product
    if (path === 'products') {
      const product = {\n        ...body,\n        createdAt: new Date()\n      };\n      \n      const result = await db.collection('products').insertOne(product);\n      \n      return NextResponse.json({\n        success: true,\n        message: 'Product added successfully',\n        productId: result.insertedId\n      });\n    }

    return NextResponse.json({ success: false, error: 'Route not found' }, { status: 404 });\n    \n  } catch (error) {\n    console.error('API Error:', error);\n    return NextResponse.json({ success: false, error: error.message }, { status: 500 });\n  }\n}

export async function PUT(request) {
  try {
    const db = await connectDB();
    const { pathname } = new URL(request.url);
    const path = pathname.replace('/api/', '');
    const body = await request.json();

    // PUT /api/products/:id - Update product
    if (path.startsWith('products/')) {
      const id = path.split('/')[1];
      const { _id, ...updateData } = body;
      
      await db.collection('products').updateOne(
        { _id: new ObjectId(id) },
        { $set: { ...updateData, updatedAt: new Date() } }
      );
      
      return NextResponse.json({
        success: true,
        message: 'Product updated successfully'
      });
    }

    // PUT /api/quotes/:id - Update quote status
    if (path.startsWith('quotes/')) {
      const id = path.split('/')[1];
      const { status } = body;
      
      await db.collection('quotes').updateOne(
        { _id: new ObjectId(id) },
        { $set: { status, updatedAt: new Date() } }
      );
      
      return NextResponse.json({
        success: true,
        message: 'Quote status updated successfully'
      });
    }

    return NextResponse.json({ success: false, error: 'Route not found' }, { status: 404 });
    
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function DELETE(request) {
  try {
    const db = await connectDB();
    const { pathname } = new URL(request.url);
    const path = pathname.replace('/api/', '');

    // DELETE /api/products/:id
    if (path.startsWith('products/')) {
      const id = path.split('/')[1];
      await db.collection('products').deleteOne({ _id: new ObjectId(id) });
      
      return NextResponse.json({
        success: true,
        message: 'Product deleted successfully'
      });
    }

    return NextResponse.json({ success: false, error: 'Route not found' }, { status: 404 });
    
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}