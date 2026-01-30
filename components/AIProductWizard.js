'use client';

import { useState, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import { CheckCircle2, Zap, Clock, Upload, X } from 'lucide-react';

export default function AIProductWizard({ onProductSaved }) {
  const [wizardStep, setWizardStep] = useState(1);
  const [formData, setFormData] = useState({
    productName: '',
    material: '',
    category: '',
    industry: '',
    customNotes: '',
    images: []
  });
  const [generatedProduct, setGeneratedProduct] = useState(null);
  const [generating, setGenerating] = useState(false);
  const [materialProperties, setMaterialProperties] = useState(null);
  const [imagePreview, setImagePreview] = useState([]);

  const loadMaterialProperties = useCallback(async (material) => {
    if (!material) {
      setMaterialProperties(null);
      return;
    }
    try {
      const res = await fetch(`/api/materials/${material}`);
      const data = await res.json();
      if (data.success) {
        setMaterialProperties(data.properties);
      }
    } catch (error) {
      console.error('Error loading material properties:', error);
    }
  }, []);

  const handleFormChange = useCallback((field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  }, []);

  const handleMaterialChange = useCallback((value) => {
    setFormData(prev => ({ ...prev, material: value }));
    loadMaterialProperties(value);
  }, [loadMaterialProperties]);

  const handleImageUpload = useCallback((e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;

    files.forEach(file => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result;
        setFormData(prev => ({
          ...prev,
          images: [...prev.images, base64String]
        }));
        setImagePreview(prev => [...prev, base64String]);
      };
      reader.readAsDataURL(file);
    });
  }, []);

  const handleImageUrlAdd = useCallback((url) => {
    if (url.trim()) {
      setFormData(prev => ({
        ...prev,
        images: [...prev.images, url.trim()]
      }));
      setImagePreview(prev => [...prev, url.trim()]);
    }
  }, []);

  const removeImage = useCallback((index) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }));
    setImagePreview(prev => prev.filter((_, i) => i !== index));
  }, []);

  const generateProductWithAI = async () => {
    if (!formData.productName || !formData.material || !formData.category) {
      alert('Please fill in Product Name, Material, and Category');
      return;
    }

    setGenerating(true);
    try {
      const res = await fetch('/api/products/ai-generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productName: formData.productName,
          material: formData.material,
          category: formData.category,
          industry: formData.industry || 'Oil & Gas',
          customNotes: formData.customNotes,
          images: formData.images.length > 0 ? formData.images : [
            'https://images.unsplash.com/photo-1591020330942-e9c3bce82096',
            'https://images.pexels.com/photos/3283430/pexels-photo-3283430.jpeg'
          ]
        })
      });
      const data = await res.json();
      if (data.success) {
        setGeneratedProduct(data.product);
        setWizardStep(3);
      } else {
        alert(`AI Generation failed: ${data.error}`);
      }
    } catch (error) {
      console.error('Error generating product:', error);
      alert('Failed to generate product. Please try again.');
    } finally {
      setGenerating(false);
    }
  };

  const saveProduct = async () => {
    try {
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(generatedProduct)
      });
      const data = await res.json();
      if (data.success) {
        alert('Product saved successfully!');
        // Reset wizard
        setWizardStep(1);
        setFormData({
          productName: '',
          material: '',
          category: '',
          industry: '',
          customNotes: '',
          images: []
        });
        setImagePreview([]);
        setGeneratedProduct(null);
        if (onProductSaved) onProductSaved();
      }
    } catch (error) {
      console.error('Error saving product:', error);
      alert('Failed to save product. Please try again.');
    }
  };

  return (
    <Card className="bg-slate-900 border-slate-800">
      <CardHeader>
        <CardTitle className="text-white flex items-center gap-2">
          <Zap className="w-6 h-6 text-blue-400" />
          AI-Powered Product Creation Wizard
        </CardTitle>
      </CardHeader>
      <CardContent>
        {/* Progress Steps */}
        <div className="flex items-center justify-between mb-8">
          {[1, 2, 3].map((step) => (
            <div key={step} className="flex items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                wizardStep >= step ? 'bg-blue-600 text-white' : 'bg-slate-800 text-gray-400'
              }`}>
                {step}
              </div>
              {step < 3 && (
                <div className={`w-32 h-1 mx-2 ${
                  wizardStep > step ? 'bg-blue-600' : 'bg-slate-800'
                }`} />
              )}
            </div>
          ))}
        </div>

        {/* Step 1: Basic Information */}
        {wizardStep === 1 && (
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-white mb-4">Step 1: Basic Product Information</h3>
              <p className="text-gray-400 mb-6">
                Enter basic details and AI will generate complete technical specifications
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <Label className="text-gray-300 font-semibold">Product Name *</Label>
                <Input
                  value={formData.productName}
                  onChange={(e) => handleFormChange('productName', e.target.value)}
                  className="bg-slate-800 border-slate-700 text-white mt-2"
                  placeholder="e.g., High Pressure Packer Element"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label className="text-gray-300 font-semibold">Material Compound *</Label>
                  <Select value={formData.material} onValueChange={handleMaterialChange}>
                    <SelectTrigger className="bg-slate-800 border-slate-700 text-white mt-2">
                      <SelectValue placeholder="Select material" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="HNBR">HNBR - High Temp/Pressure</SelectItem>
                      <SelectItem value="NBR">NBR - General Purpose</SelectItem>
                      <SelectItem value="FKM">FKM (Viton) - Chemical Resistant</SelectItem>
                      <SelectItem value="EPDM">EPDM - Water/Steam</SelectItem>
                      <SelectItem value="FFKM">FFKM (Kalrez) - Universal Chemical</SelectItem>
                      <SelectItem value="Silicone">Silicone - Medical/Food Grade</SelectItem>
                      <SelectItem value="Neoprene">Neoprene - Weather Resistant</SelectItem>
                      <SelectItem value="AFLAS">AFLAS - Sour Gas Service</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="text-gray-300 font-semibold">Product Category *</Label>
                  <Select value={formData.category} onValueChange={(value) => handleFormChange('category', value)}>
                    <SelectTrigger className="bg-slate-800 border-slate-700 text-white mt-2">
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Packer Elements">Packer Elements</SelectItem>
                      <SelectItem value="O-Rings">O-Rings</SelectItem>
                      <SelectItem value="Gaskets">Gaskets</SelectItem>
                      <SelectItem value="Swab Cups">Swab Cups</SelectItem>
                      <SelectItem value="Cementing Plugs">Cementing Plugs</SelectItem>
                      <SelectItem value="Diaphragms">Diaphragms</SelectItem>
                      <SelectItem value="Wiper Rings">Wiper Rings</SelectItem>
                      <SelectItem value="Gas Lift Valves">Gas Lift Valves</SelectItem>
                      <SelectItem value="Specialized Components">Specialized Components</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label className="text-gray-300 font-semibold">Primary Industry</Label>
                <Select value={formData.industry} onValueChange={(value) => handleFormChange('industry', value)}>
                  <SelectTrigger className="bg-slate-800 border-slate-700 text-white mt-2">
                    <SelectValue placeholder="Select industry (optional)" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Oil & Gas">Oil & Gas</SelectItem>
                    <SelectItem value="Automotive">Automotive</SelectItem>
                    <SelectItem value="Petrochemical">Petrochemical</SelectItem>
                    <SelectItem value="Cementing">Cementing</SelectItem>
                    <SelectItem value="Heavy Manufacturing">Heavy Manufacturing</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-gray-300 font-semibold">Additional Notes (Optional)</Label>
                <Textarea
                  value={formData.customNotes}
                  onChange={(e) => handleFormChange('customNotes', e.target.value)}
                  className="bg-slate-800 border-slate-700 text-white mt-2 min-h-24"
                  placeholder="Any specific requirements, special features, target applications..."
                />
              </div>

              <div>
                <Label className="text-gray-300 font-semibold">Product Images</Label>
                <p className="text-gray-500 text-sm mt-1 mb-3">Upload product images or add image URLs</p>
                
                <div className="space-y-3">
                  {/* File Upload */}
                  <div>
                    <label className="flex items-center justify-center w-full h-32 px-4 transition bg-slate-800 border-2 border-slate-700 border-dashed rounded-lg appearance-none cursor-pointer hover:border-blue-500 focus:outline-none">
                      <div className="flex flex-col items-center space-y-2">
                        <Upload className="w-8 h-8 text-gray-400" />
                        <span className="font-medium text-gray-400">
                          Click to upload images
                        </span>
                        <span className="text-sm text-gray-500">PNG, JPG, WebP up to 10MB</span>
                      </div>
                      <input
                        type="file"
                        className="hidden"
                        accept="image/*"
                        multiple
                        onChange={handleImageUpload}
                      />
                    </label>
                  </div>

                  {/* Image Previews */}
                  {imagePreview.length > 0 && (
                    <div className="grid grid-cols-3 gap-3">
                      {imagePreview.map((img, idx) => (
                        <div key={idx} className="relative group">
                          <img
                            src={img}
                            alt={`Product ${idx + 1}`}
                            className="w-full h-32 object-cover rounded-lg border-2 border-slate-700"
                          />
                          <button
                            type="button"
                            onClick={() => removeImage(idx)}
                            className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="text-sm text-gray-500 text-center">
                    {imagePreview.length === 0 ? 'No images added yet' : `${imagePreview.length} image(s) added`}
                  </div>
                </div>
              </div>
            </div>

            {materialProperties && (
              <Card className="bg-slate-800 border-slate-700 mt-6">
                <CardHeader>
                  <CardTitle className="text-white text-sm">Material Properties Preview</CardTitle>
                </CardHeader>
                <CardContent className="grid md:grid-cols-3 gap-4 text-sm">
                  <div>
                    <div className="text-gray-400">Temperature Range</div>
                    <div className="text-white font-medium">
                      {materialProperties.tempRange.min}°C to {materialProperties.tempRange.max}°C
                    </div>
                  </div>
                  <div>
                    <div className="text-gray-400">Pressure Rating</div>
                    <div className="text-white font-medium">
                      Up to {materialProperties.pressureRating.typical} psi
                    </div>
                  </div>
                  <div>
                    <div className="text-gray-400">Hardness</div>
                    <div className="text-white font-medium">
                      {materialProperties.hardnessRange.typical} Shore A
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            <div className="flex gap-4 mt-8">
              <Button 
                className="flex-1 bg-blue-600 hover:bg-blue-700"
                onClick={() => setWizardStep(2)}
                disabled={!formData.productName || !formData.material || !formData.category}
              >
                Continue to AI Generation
              </Button>
            </div>
          </div>
        )}

        {/* Step 2: AI Generation */}
        {wizardStep === 2 && (
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-white mb-4">Step 2: Generate with AI</h3>
              <p className="text-gray-400 mb-6">
                Our AI will generate complete technical descriptions, applications, and SEO content
              </p>
            </div>

            <Card className="bg-slate-800 border-slate-700">
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-400 mt-0.5" />
                    <div>
                      <div className="text-white font-medium">Product Name</div>
                      <div className="text-gray-400">{formData.productName}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-400 mt-0.5" />
                    <div>
                      <div className="text-white font-medium">Material</div>
                      <div className="text-gray-400">{formData.material}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-400 mt-0.5" />
                    <div>
                      <div className="text-white font-medium">Category</div>
                      <div className="text-gray-400">{formData.category}</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="bg-blue-900/20 border border-blue-700 rounded-lg p-6">
              <h4 className="text-white font-semibold mb-3">AI Will Generate:</h4>
              <ul className="space-y-2 text-gray-300">
                <li className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-blue-400" />
                  SEO-optimized product descriptions
                </li>
                <li className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-blue-400" />
                  Technical specifications and compliance standards
                </li>
                <li className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-blue-400" />
                  Industry-specific applications
                </li>
                <li className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-blue-400" />
                  Chemical resistance properties
                </li>
                <li className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-blue-400" />
                  SEO keywords and meta tags
                </li>
              </ul>
            </div>

            <div className="flex gap-4 mt-8">
              <Button 
                variant="outline"
                className="flex-1"
                onClick={() => setWizardStep(1)}
                disabled={generating}
              >
                Back
              </Button>
              <Button 
                className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                onClick={generateProductWithAI}
                disabled={generating}
              >
                {generating ? (
                  <>
                    <Clock className="w-4 h-4 mr-2 animate-spin" />
                    Generating with AI...
                  </>
                ) : (
                  <>
                    <Zap className="w-4 h-4 mr-2" />
                    Generate with AI
                  </>
                )}
              </Button>
            </div>
          </div>
        )}

        {/* Step 3: Review & Save */}
        {wizardStep === 3 && generatedProduct && (
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-white mb-4">Step 3: Review & Save</h3>
              <p className="text-gray-400 mb-6">
                Review the AI-generated content and save to database
              </p>
            </div>

            <ScrollArea className="h-[600px] pr-4">
              <div className="space-y-4">
                <Card className="bg-slate-800 border-slate-700">
                  <CardHeader>
                    <CardTitle className="text-white text-sm">Product Name & SKU</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div>
                      <div className="text-gray-400 text-sm">Name</div>
                      <div className="text-white">{generatedProduct.name}</div>
                    </div>
                    <div>
                      <div className="text-gray-400 text-sm">SKU (Auto-generated)</div>
                      <div className="text-white">{generatedProduct.sku}</div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-slate-800 border-slate-700">
                  <CardHeader>
                    <CardTitle className="text-white text-sm">Short Description</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-gray-300">{generatedProduct.shortDescription}</div>
                  </CardContent>
                </Card>

                <Card className="bg-slate-800 border-slate-700">
                  <CardHeader>
                    <CardTitle className="text-white text-sm">Product Images</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {generatedProduct.images && generatedProduct.images.length > 0 ? (
                      <div className="grid grid-cols-3 gap-3">
                        {generatedProduct.images.map((img, idx) => (
                          <img
                            key={idx}
                            src={img}
                            alt={`Product ${idx + 1}`}
                            className="w-full h-32 object-cover rounded-lg border-2 border-slate-700"
                          />
                        ))}
                      </div>
                    ) : (
                      <div className="text-gray-400 text-sm">No images added</div>
                    )}
                  </CardContent>
                </Card>

                <Card className="bg-slate-800 border-slate-700">
                  <CardHeader>
                    <CardTitle className="text-white text-sm">Applications</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {generatedProduct.applications?.map((app, idx) => (
                        <Badge key={idx} variant="outline" className="text-blue-400 border-blue-500">
                          {app}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-slate-800 border-slate-700">
                  <CardHeader>
                    <CardTitle className="text-white text-sm">SEO Keywords</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {generatedProduct.seoKeywords?.map((keyword, idx) => (
                        <Badge key={idx} variant="outline" className="text-gray-300">
                          {keyword}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </ScrollArea>

            <div className="flex gap-4 mt-8">
              <Button 
                variant="outline"
                className="flex-1"
                onClick={() => setWizardStep(2)}
              >
                Back
              </Button>
              <Button 
                className="flex-1 bg-green-600 hover:bg-green-700"
                onClick={saveProduct}
              >
                <CheckCircle2 className="w-4 h-4 mr-2" />
                Save Product
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
