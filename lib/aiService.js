import { GoogleGenerativeAI } from '@google/generative-ai';
import { getMaterialProperties, getCategoryProperties } from './materialDatabase';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export async function generateProductContent(params) {
  try {
    const { productName, material, category, industry, customNotes } = params;
    
    // Get material and category intelligence
    const materialProps = getMaterialProperties(material);
    const categoryProps = getCategoryProperties(category);
    
    if (!materialProps) {
      throw new Error(`Material '${material}' not found in database`);
    }
    
    // Build context for AI
    const context = `
You are a technical writer for an industrial rubber products manufacturer specializing in sealing solutions for Oil & Gas, Automotive, and Petrochemical industries.

Product Details:
- Product Name: ${productName}
- Material: ${material} (${materialProps.fullName})
- Category: ${category}
- Industry: ${industry}
${customNotes ? `- Additional Notes: ${customNotes}` : ''}

Material Properties:
- Temperature Range: ${materialProps.tempRange.min}°C to ${materialProps.tempRange.max}°C
- Pressure Rating: Up to ${materialProps.pressureRating.typical} psi
- Chemical Resistance: ${materialProps.chemicalResistance.join(', ')}
- Key Features: ${materialProps.features.join(', ')}
- Compliance Standards: ${materialProps.compliance.join(', ')}

${categoryProps ? `Category Information:
- Typical Applications: ${categoryProps.typicalApplications.join(', ')}
- Key Features: ${categoryProps.keyFeatures.join(', ')}` : ''}

Generate the following content in JSON format:
1. shortDescription: 150 characters max, technical and concise, highlighting key selling points
2. longDescription: 2-3 paragraphs, detailed technical description for B2B buyers, include performance characteristics and value proposition
3. applications: Array of 4-6 specific applications where this product excels
4. seoKeywords: Array of 10 relevant SEO keywords for this product
5. slug: SEO-friendly URL slug (lowercase, hyphens)

IMPORTANT: Return ONLY valid JSON, no markdown formatting, no code blocks, no explanations.
`;
    
    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash-exp' });
    const result = await model.generateContent(context);
    const response = await result.response;
    const text = response.text();
    
    // Clean response (remove markdown if present)
    let cleanText = text.trim();
    if (cleanText.startsWith('```json')) {
      cleanText = cleanText.replace(/```json\n?/g, '').replace(/```\n?/g, '');
    } else if (cleanText.startsWith('```')) {
      cleanText = cleanText.replace(/```\n?/g, '');
    }
    
    const generatedContent = JSON.parse(cleanText);
    
    // Return complete product data with AI-generated content + database properties
    return {
      name: productName,
      sku: generateSKU(category, material),
      slug: generatedContent.slug,
      category: category,
      industry: Array.isArray(industry) ? industry : [industry],
      shortDescription: generatedContent.shortDescription,
      longDescription: generatedContent.longDescription,
      material: material,
      materialFullName: materialProps.fullName,
      hardness: `${materialProps.hardnessRange.typical} Shore A`,
      tempRange: materialProps.tempRange,
      pressureRating: { value: materialProps.pressureRating.typical, unit: materialProps.pressureRating.unit },
      chemicalResistance: materialProps.chemicalResistance,
      compliance: materialProps.compliance,
      applications: generatedContent.applications,
      seoKeywords: generatedContent.seoKeywords,
      dimensions: categoryProps?.commonSizes?.[0] || 'Custom sizes available',
      features: materialProps.features,
      limitations: materialProps.limitations,
      color: materialProps.color,
      density: materialProps.density,
      price: 'Request Quote',
      featured: false
    };
    
  } catch (error) {
    console.error('AI Generation Error:', error);
    throw new Error(`Failed to generate product content: ${error.message}`);
  }
}

function generateSKU(category, material) {
  const categoryMap = {
    'Packer Elements': 'PE',
    'O-Rings': 'OR',
    'Gaskets': 'GK',
    'Swab Cups': 'SC',
    'Cementing Plugs': 'CP',
    'Diaphragms': 'DIA',
    'Wiper Rings': 'WR',
    'Gas Lift Valves': 'GLV',
    'Specialized Components': 'SC'
  };
  
  const catCode = categoryMap[category] || 'PROD';
  const matCode = material.substring(0, 4).toUpperCase();
  const randomNum = Math.floor(Math.random() * 900) + 100;
  
  return `SPR-${catCode}-${randomNum}-${matCode}`;
}