'use client';

import { useState, useEffect, useCallback, useRef, memo } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Search, Filter, Settings, Package, ShoppingCart, CheckCircle2, Award, Globe, TrendingUp, FileText, Phone, Mail, MapPin, ChevronRight, Star, Zap, Shield, Clock } from 'lucide-react';

// Memoized AI Wizard Step 1 Component
const AIWizardStep1 = memo(({ 
  aiFormData, 
  onFormChange, 
  onMaterialChange, 
  materialProperties,
  onNextStep 
}) => {
  return (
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
            value={aiFormData.productName}
            onChange={(e) => onFormChange('productName', e.target.value)}
            className="bg-slate-800 border-slate-700 text-white mt-2"
            placeholder="e.g., High Pressure Packer Element, Heavy Duty O-Ring Set"
          />
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <Label className="text-gray-300 font-semibold">Material Compound *</Label>
            <Select 
              value={aiFormData.material} 
              onValueChange={onMaterialChange}
            >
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
            <Select 
              value={aiFormData.category} 
              onValueChange={(value) => onFormChange('category', value)}
            >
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
          <Select 
            value={aiFormData.industry} 
            onValueChange={(value) => onFormChange('industry', value)}
          >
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
            value={aiFormData.customNotes}
            onChange={(e) => onFormChange('customNotes', e.target.value)}
            className="bg-slate-800 border-slate-700 text-white mt-2 min-h-24"
            placeholder="Any specific requirements, special features, target applications..."
          />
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
          onClick={onNextStep}
          disabled={!aiFormData.productName || !aiFormData.material || !aiFormData.category}
        >
          Continue to AI Generation
        </Button>
      </div>
    </div>
  );
});

export default function App() {
  const [currentView, setCurrentView] = useState('home');
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [filters, setFilters] = useState({ industry: '', category: '', material: '', search: '' });
  const [filterOptions, setFilterOptions] = useState({ industries: [], categories: [], materials: [] });
  const [loading, setLoading] = useState(false);
  const [rfqForm, setRfqForm] = useState({
    productName: '',
    company: '',
    name: '',
    email: '',
    phone: '',
    industry: '',
    application: '',
    mediaType: '',
    temperature: { min: '', max: '' },
    pressure: '',
    quantity: '',
    deliveryDate: '',
    additionalNotes: ''
  });
  const [configurator, setConfigurator] = useState({
    material: 'HNBR',
    size: 'standard',
    hardness: '70'
  });
  const [quotes, setQuotes] = useState([]);
  const [stats, setStats] = useState({ totalProducts: 0, totalQuotes: 0, pendingQuotes: 0 });
  const [adminActiveTab, setAdminActiveTab] = useState('quotes');
  
  // AI Wizard State
  const [aiWizardStep, setAiWizardStep] = useState(1);
  const [aiFormData, setAiFormData] = useState({
    productName: '',
    material: '',
    category: '',
    industry: '',
    customNotes: '',
    images: ['', '']
  });
  const [aiGeneratedProduct, setAiGeneratedProduct] = useState(null);
  const [aiGenerating, setAiGenerating] = useState(false);
  const [materialProperties, setMaterialProperties] = useState(null);
  const [availableMaterials, setAvailableMaterials] = useState([]);
  const [availableCategories, setAvailableCategories] = useState([]);
  
  // Use ref to track if admin data has been loaded
  const adminDataLoadedRef = useRef(false);

  useEffect(() => {
    loadProducts();
    loadFilters();
    loadStats();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [products, filters]);

  const loadProducts = useCallback(async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/products');
      const data = await res.json();
      if (data.success) {
        setProducts(data.products);
      }
    } catch (error) {
      console.error('Error loading products:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  const loadFilters = useCallback(async () => {
    try {
      const res = await fetch('/api/filters');
      const data = await res.json();
      if (data.success) {
        setFilterOptions(data.filters);
      }
    } catch (error) {
      console.error('Error loading filters:', error);
    }
  }, []);

  const loadStats = useCallback(async () => {
    try {
      const res = await fetch('/api/stats');
      const data = await res.json();
      if (data.success) {
        setStats(data.stats);
      }
    } catch (error) {
      console.error('Error loading stats:', error);
    }
  }, []);

  const loadMaterials = useCallback(async () => {
    try {
      const res = await fetch('/api/materials');
      const data = await res.json();
      if (data.success) {
        setAvailableMaterials(data.materials);
      }
    } catch (error) {
      console.error('Error loading materials:', error);
    }
  }, []);

  const loadCategories = useCallback(async () => {
    try {
      const res = await fetch('/api/categories');
      const data = await res.json();
      if (data.success) {
        setAvailableCategories(data.categories);
      }
    } catch (error) {
      console.error('Error loading categories:', error);
    }
  }, []);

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

  const generateProductWithAI = async () => {
    if (!aiFormData.productName || !aiFormData.material || !aiFormData.category) {
      alert('Please fill in Product Name, Material, and Category');
      return;
    }

    setAiGenerating(true);
    try {
      const res = await fetch('/api/products/ai-generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productName: aiFormData.productName,
          material: aiFormData.material,
          category: aiFormData.category,
          industry: aiFormData.industry || 'Oil & Gas',
          customNotes: aiFormData.customNotes,
          images: aiFormData.images.filter(img => img.trim() !== '')
        })
      });
      const data = await res.json();
      if (data.success) {
        setAiGeneratedProduct(data.product);
        setAiWizardStep(3);
      } else {
        alert(`AI Generation failed: ${data.error}`);
      }
    } catch (error) {
      console.error('Error generating product:', error);
      alert('Failed to generate product. Please try again.');
    } finally {
      setAiGenerating(false);
    }
  };

  const saveAIProduct = async () => {
    try {
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(aiGeneratedProduct)
      });
      const data = await res.json();
      if (data.success) {
        alert('Product saved successfully!');
        // Reset wizard
        setAiWizardStep(1);
        setAiFormData({
          productName: '',
          material: '',
          category: '',
          industry: '',
          customNotes: '',
          images: ['', '']
        });
        setAiGeneratedProduct(null);
        loadProducts();
        loadStats();
      }
    } catch (error) {
      console.error('Error saving product:', error);
      alert('Failed to save product. Please try again.');
    }
  };

  // Memoized handlers for AI form to prevent re-renders
  const handleAiFormChange = useCallback((field, value) => {
    setAiFormData(prev => ({ ...prev, [field]: value }));
  }, []);

  const handleMaterialChange = useCallback((value) => {
    setAiFormData(prev => ({ ...prev, material: value }));
    loadMaterialProperties(value);
  }, [loadMaterialProperties]);

  const loadQuotes = useCallback(async () => {
    try {
      const res = await fetch('/api/quotes');
      const data = await res.json();
      if (data.success) {
        setQuotes(data.quotes);
      }
    } catch (error) {
      console.error('Error loading quotes:', error);
    }
  }, []);

  const applyFilters = useCallback(() => {
    let filtered = [...products];

    if (filters.industry) {
      filtered = filtered.filter(p => p.industry?.includes(filters.industry));
    }
    if (filters.category) {
      filtered = filtered.filter(p => p.category === filters.category);
    }
    if (filters.material) {
      filtered = filtered.filter(p => p.material?.toLowerCase().includes(filters.material.toLowerCase()));
    }
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      filtered = filtered.filter(p => 
        p.name?.toLowerCase().includes(searchLower) ||
        p.shortDescription?.toLowerCase().includes(searchLower) ||
        p.sku?.toLowerCase().includes(searchLower)
      );
    }

    setFilteredProducts(filtered);
  }, [products, filters]);

  const handleRFQSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/quotes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(rfqForm)
      });
      const data = await res.json();
      if (data.success) {
        alert('Quote request submitted successfully! Our team will contact you within 24 hours.');
        setRfqForm({
          productName: '',
          company: '',
          name: '',
          email: '',
          phone: '',
          industry: '',
          application: '',
          mediaType: '',
          temperature: { min: '', max: '' },
          pressure: '',
          quantity: '',
          deliveryDate: '',
          additionalNotes: ''
        });
        setCurrentView('home');
      }
    } catch (error) {
      console.error('Error submitting RFQ:', error);
      alert('Error submitting quote request. Please try again.');
    }
  };

  const openProductDetail = (product) => {
    setSelectedProduct(product);
    setCurrentView('product-detail');
  };

  const openRFQ = (product) => {
    setRfqForm(prev => ({ ...prev, productName: product.name }));
    setCurrentView('rfq');
  };

  // Home Page
  const HomePage = () => (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900">
      {/* Hero Section */}
      <section className="relative h-[600px] overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ 
            backgroundImage: `linear-gradient(rgba(15, 23, 42, 0.85), rgba(15, 23, 42, 0.85)), url('https://images.unsplash.com/photo-1513295202663-54cd69dd2b43')`,
            backgroundPosition: 'center'
          }}
        />
        <div className="relative container mx-auto px-6 h-full flex items-center">
          <div className="max-w-3xl text-white">
            <div className="flex items-center gap-2 mb-4">
              <Shield className="w-8 h-8 text-blue-400" />
              <Badge variant="outline" className="text-blue-300 border-blue-400">ISO 9001:2015 Certified</Badge>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Critical Sealing Solutions for <span className="text-blue-400">Extreme Environments</span>
            </h1>
            <p className="text-xl mb-8 text-gray-300">
              Engineered polymer components for Oil & Gas, Petrochemical, and Automotive applications. 
              15 years of zero-failure reliability.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" onClick={() => setCurrentView('products')} className="bg-blue-600 hover:bg-blue-700">
                <Package className="mr-2 h-5 w-5" /> Explore Products
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-slate-900">
                <FileText className="mr-2 h-5 w-5" /> Download Catalog
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="bg-slate-900 py-6 border-y border-slate-800">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="text-white">
              <div className="text-3xl font-bold text-blue-400">15+</div>
              <div className="text-sm text-gray-400">Years Experience</div>
            </div>
            <div className="text-white">
              <div className="text-3xl font-bold text-blue-400">500+</div>
              <div className="text-sm text-gray-400">Product SKUs</div>
            </div>
            <div className="text-white">
              <div className="text-3xl font-bold text-blue-400">₹16.9Cr</div>
              <div className="text-sm text-gray-400">Annual Revenue</div>
            </div>
            <div className="text-white">
              <div className="text-3xl font-bold text-blue-400">Global</div>
              <div className="text-sm text-gray-400">Export Capability</div>
            </div>
          </div>
        </div>
      </section>

      {/* Industry Solutions */}
      <section className="py-20 bg-slate-950">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">Industry Solutions</h2>
            <p className="text-gray-400 text-lg">Specialized sealing solutions engineered for your industry</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Oil & Gas',
                description: 'HPHT packer elements, swab cups, and cementing plugs for upstream, midstream, and downstream operations.',
                image: 'https://images.unsplash.com/photo-1580327634263-1fb5d8cda1d1',
                icon: <Zap className="w-8 h-8" />
              },
              {
                title: 'Automotive',
                description: 'Precision O-rings, gaskets, and diaphragms for hydraulic systems, transmissions, and engine applications.',
                image: 'https://images.unsplash.com/photo-1542274368-443d694d79aa',
                icon: <TrendingUp className="w-8 h-8" />
              },
              {
                title: 'Petrochemical',
                description: 'Chemical-resistant seals for reactors, pumps, and process equipment handling aggressive media.',
                image: 'https://images.pexels.com/photos/10546018/pexels-photo-10546018.jpeg',
                icon: <Shield className="w-8 h-8" />
              }
            ].map((industry, idx) => (
              <Card key={idx} className="group overflow-hidden bg-slate-900 border-slate-800 hover:border-blue-500 transition-all cursor-pointer">
                <div className="relative h-48 overflow-hidden">
                  <img src={industry.image} alt={industry.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent" />
                  <div className="absolute bottom-4 left-4 text-blue-400">
                    {industry.icon}
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="text-white">{industry.title}</CardTitle>
                  <CardDescription className="text-gray-400">{industry.description}</CardDescription>
                </CardHeader>
                <CardFooter>
                  <Button variant="ghost" className="text-blue-400 hover:text-blue-300" onClick={() => setCurrentView('products')}>
                    Explore Solutions <ChevronRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-slate-900">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">Featured Products</h2>
            <p className="text-gray-400 text-lg">Our most trusted sealing solutions</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {products.filter(p => p.featured).slice(0, 3).map((product) => (
              <Card key={product._id} className="bg-slate-950 border-slate-800 hover:border-blue-500 transition-all cursor-pointer" onClick={() => openProductDetail(product)}>
                <div className="relative h-56 overflow-hidden bg-slate-900">
                  <img src={product.images?.[0] || 'https://images.unsplash.com/photo-1591020330942-e9c3bce82096'} alt={product.name} className="w-full h-full object-cover" />
                  {product.featured && (
                    <Badge className="absolute top-4 right-4 bg-blue-600">Featured</Badge>
                  )}
                </div>
                <CardHeader>
                  <div className="text-sm text-gray-500 mb-2">{product.sku}</div>
                  <CardTitle className="text-white text-lg">{product.name}</CardTitle>
                  <CardDescription className="text-gray-400">{product.shortDescription}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <Badge variant="outline" className="text-blue-400 border-blue-500">{product.material}</Badge>
                    <Badge variant="outline" className="text-gray-400">{product.pressureRating?.value} {product.pressureRating?.unit}</Badge>
                  </div>
                </CardContent>
                <CardFooter className="flex gap-2">
                  <Button variant="outline" className="flex-1" onClick={(e) => { e.stopPropagation(); openProductDetail(product); }}>
                    View Details
                  </Button>
                  <Button className="flex-1 bg-blue-600 hover:bg-blue-700" onClick={(e) => { e.stopPropagation(); openRFQ(product); }}>
                    Request Quote
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-900 to-blue-700">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to Get Started?</h2>
          <p className="text-xl text-blue-100 mb-8">Contact our technical team for custom solutions and technical support</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-900">
              <Phone className="mr-2 h-5 w-5" /> Call: +91-9825-093-591
            </Button>
            <Button size="lg" className="bg-white text-blue-900 hover:bg-gray-100" onClick={() => setCurrentView('rfq')}>
              <Mail className="mr-2 h-5 w-5" /> Request Technical Quote
            </Button>
          </div>
        </div>
      </section>
    </div>
  );

  // Products Catalog Page
  const ProductsPage = () => (
    <div className="min-h-screen bg-slate-950">
      <div className="bg-gradient-to-r from-blue-900 to-slate-900 py-12">
        <div className="container mx-auto px-6">
          <h1 className="text-4xl font-bold text-white mb-4">Product Catalog</h1>
          <p className="text-gray-300">Browse our comprehensive range of industrial rubber sealing solutions</p>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        {/* Filters */}
        <Card className="mb-8 bg-slate-900 border-slate-800">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <Filter className="mr-2 h-5 w-5" /> Filter Products
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-4 gap-4">
              <div>
                <Label className="text-gray-400">Search</Label>
                <Input 
                  placeholder="Search products..." 
                  value={filters.search}
                  onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
                  className="bg-slate-800 border-slate-700 text-white"
                />
              </div>
              <div>
                <Label className="text-gray-400">Industry</Label>
                <Select value={filters.industry || 'all'} onValueChange={(value) => setFilters(prev => ({ ...prev, industry: value === 'all' ? '' : value }))}>
                  <SelectTrigger className="bg-slate-800 border-slate-700 text-white">
                    <SelectValue placeholder="All Industries" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Industries</SelectItem>
                    {filterOptions.industries.map((ind) => (
                      <SelectItem key={ind} value={ind}>{ind}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-gray-400">Category</Label>
                <Select value={filters.category || 'all'} onValueChange={(value) => setFilters(prev => ({ ...prev, category: value === 'all' ? '' : value }))}>
                  <SelectTrigger className="bg-slate-800 border-slate-700 text-white">
                    <SelectValue placeholder="All Categories" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    {filterOptions.categories.map((cat) => (
                      <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-gray-400">Material</Label>
                <Select value={filters.material || 'all'} onValueChange={(value) => setFilters(prev => ({ ...prev, material: value === 'all' ? '' : value }))}>
                  <SelectTrigger className="bg-slate-800 border-slate-700 text-white">
                    <SelectValue placeholder="All Materials" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Materials</SelectItem>
                    {filterOptions.materials.map((mat) => (
                      <SelectItem key={mat} value={mat}>{mat}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            {(filters.industry || filters.category || filters.material || filters.search) && (
              <Button 
                variant="ghost" 
                className="mt-4 text-blue-400"
                onClick={() => setFilters({ industry: '', category: '', material: '', search: '' })}
              >
                Clear Filters
              </Button>
            )}
          </CardContent>
        </Card>

        {/* Results */}
        <div className="mb-4 text-gray-400">
          Showing {filteredProducts.length} products
        </div>
        
        {loading ? (
          <div className="text-center py-20 text-gray-400">Loading products...</div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-20 text-gray-400">No products found. Try adjusting your filters.</div>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <Card key={product._id} className="bg-slate-900 border-slate-800 hover:border-blue-500 transition-all cursor-pointer" onClick={() => openProductDetail(product)}>
                <div className="relative h-56 overflow-hidden bg-slate-800">
                  <img src={product.images?.[0] || 'https://images.unsplash.com/photo-1591020330942-e9c3bce82096'} alt={product.name} className="w-full h-full object-cover" />
                </div>
                <CardHeader>
                  <div className="text-sm text-gray-500 mb-2">{product.sku}</div>
                  <CardTitle className="text-white text-lg">{product.name}</CardTitle>
                  <CardDescription className="text-gray-400">{product.shortDescription}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between text-gray-400">
                      <span>Material:</span>
                      <span className="text-blue-400">{product.material}</span>
                    </div>
                    <div className="flex justify-between text-gray-400">
                      <span>Temperature:</span>
                      <span>{product.tempRange?.min}°C to {product.tempRange?.max}°C</span>
                    </div>
                    <div className="flex justify-between text-gray-400">
                      <span>Pressure:</span>
                      <span>{product.pressureRating?.value} {product.pressureRating?.unit}</span>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex gap-2">
                  <Button variant="outline" className="flex-1" onClick={(e) => { e.stopPropagation(); openProductDetail(product); }}>
                    Details
                  </Button>
                  <Button className="flex-1 bg-blue-600 hover:bg-blue-700" onClick={(e) => { e.stopPropagation(); openRFQ(product); }}>
                    Quote
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  // Product Detail Page
  const ProductDetailPage = () => {
    if (!selectedProduct) return null;

    return (
      <div className="min-h-screen bg-slate-950">
        <div className="bg-gradient-to-r from-blue-900 to-slate-900 py-8">
          <div className="container mx-auto px-6">
            <Button variant="ghost" className="text-white mb-4" onClick={() => setCurrentView('products')}>
              ← Back to Products
            </Button>
            <div className="text-sm text-gray-400 mb-2">{selectedProduct.sku}</div>
            <h1 className="text-4xl font-bold text-white mb-4">{selectedProduct.name}</h1>
            <div className="flex flex-wrap gap-2">
              {selectedProduct.compliance?.map((comp) => (
                <Badge key={comp} className="bg-blue-600">{comp}</Badge>
              ))}
            </div>
          </div>
        </div>

        <div className="container mx-auto px-6 py-8">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Left: Images & Configurator */}
            <div>
              <Card className="bg-slate-900 border-slate-800 mb-6">
                <CardContent className="p-6">
                  <div className="relative h-96 bg-slate-800 rounded-lg overflow-hidden mb-4">
                    <img 
                      src={selectedProduct.images?.[0] || 'https://images.unsplash.com/photo-1591020330942-e9c3bce82096'} 
                      alt={selectedProduct.name} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    {selectedProduct.images?.map((img, idx) => (
                      <div key={idx} className="h-20 bg-slate-800 rounded overflow-hidden cursor-pointer hover:ring-2 ring-blue-500">
                        <img src={img} alt={`View ${idx + 1}`} className="w-full h-full object-cover" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* 2D Configurator */}
              <Card className="bg-slate-900 border-slate-800">
                <CardHeader>
                  <CardTitle className="text-white">Product Configurator</CardTitle>
                  <CardDescription className="text-gray-400">Customize specifications for your application</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label className="text-gray-400">Material Compound</Label>
                    <Select value={configurator.material} onValueChange={(value) => setConfigurator(prev => ({ ...prev, material: value }))}>
                      <SelectTrigger className="bg-slate-800 border-slate-700 text-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="HNBR">HNBR - High Temp/Pressure</SelectItem>
                        <SelectItem value="NBR">NBR - General Purpose</SelectItem>
                        <SelectItem value="FKM">Viton (FKM) - Chemical Resistant</SelectItem>
                        <SelectItem value="EPDM">EPDM - Water/Steam</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label className="text-gray-400">Size Configuration</Label>
                    <Select value={configurator.size} onValueChange={(value) => setConfigurator(prev => ({ ...prev, size: value }))}>
                      <SelectTrigger className="bg-slate-800 border-slate-700 text-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="standard">Standard Sizes</SelectItem>
                        <SelectItem value="custom">Custom Dimensions</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label className="text-gray-400">Hardness (Shore A)</Label>
                    <Select value={configurator.hardness} onValueChange={(value) => setConfigurator(prev => ({ ...prev, hardness: value }))}>
                      <SelectTrigger className="bg-slate-800 border-slate-700 text-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="60">60 Shore A - Soft</SelectItem>
                        <SelectItem value="70">70 Shore A - Medium</SelectItem>
                        <SelectItem value="80">80 Shore A - Hard</SelectItem>
                        <SelectItem value="90">90 Shore A - Very Hard</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button className="w-full bg-blue-600 hover:bg-blue-700" onClick={() => openRFQ(selectedProduct)}>
                    Request Quote with Configuration
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Right: Details */}
            <div>
              <Tabs defaultValue="specs" className="w-full">
                <TabsList className="grid w-full grid-cols-3 bg-slate-900">
                  <TabsTrigger value="specs" className="data-[state=active]:bg-slate-800">Specifications</TabsTrigger>
                  <TabsTrigger value="applications" className="data-[state=active]:bg-slate-800">Applications</TabsTrigger>
                  <TabsTrigger value="compatibility" className="data-[state=active]:bg-slate-800">Compatibility</TabsTrigger>
                </TabsList>

                <TabsContent value="specs">
                  <Card className="bg-slate-900 border-slate-800">
                    <CardHeader>
                      <CardTitle className="text-white">Technical Specifications</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-gray-300">{selectedProduct.longDescription}</p>
                      <div className="space-y-3 mt-6">
                        <div className="flex justify-between py-2 border-b border-slate-800">
                          <span className="text-gray-400">Material:</span>
                          <span className="text-white font-medium">{selectedProduct.material}</span>
                        </div>
                        <div className="flex justify-between py-2 border-b border-slate-800">
                          <span className="text-gray-400">Hardness:</span>
                          <span className="text-white font-medium">{selectedProduct.hardness}</span>
                        </div>
                        <div className="flex justify-between py-2 border-b border-slate-800">
                          <span className="text-gray-400">Temperature Range:</span>
                          <span className="text-white font-medium">{selectedProduct.tempRange?.min}°C to {selectedProduct.tempRange?.max}°C</span>
                        </div>
                        <div className="flex justify-between py-2 border-b border-slate-800">
                          <span className="text-gray-400">Pressure Rating:</span>
                          <span className="text-white font-medium">{selectedProduct.pressureRating?.value} {selectedProduct.pressureRating?.unit}</span>
                        </div>
                        <div className="flex justify-between py-2 border-b border-slate-800">
                          <span className="text-gray-400">Dimensions:</span>
                          <span className="text-white font-medium">{selectedProduct.dimensions}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="applications">
                  <Card className="bg-slate-900 border-slate-800">
                    <CardHeader>
                      <CardTitle className="text-white">Applications</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {selectedProduct.applications?.map((app, idx) => (
                          <div key={idx} className="flex items-start gap-3 p-3 bg-slate-800 rounded-lg">
                            <CheckCircle2 className="w-5 h-5 text-blue-400 mt-0.5" />
                            <span className="text-gray-300">{app}</span>
                          </div>
                        ))}
                      </div>
                      <div className="mt-6">
                        <h4 className="text-white font-semibold mb-3">Industries</h4>
                        <div className="flex flex-wrap gap-2">
                          {selectedProduct.industry?.map((ind, idx) => (
                            <Badge key={idx} variant="outline" className="text-blue-400 border-blue-500">{ind}</Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="compatibility">
                  <Card className="bg-slate-900 border-slate-800">
                    <CardHeader>
                      <CardTitle className="text-white">Chemical Resistance</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {selectedProduct.chemicalResistance?.map((chem, idx) => (
                          <div key={idx} className="flex items-center justify-between p-3 bg-slate-800 rounded-lg">
                            <span className="text-gray-300">{chem}</span>
                            <Badge className="bg-green-600">Excellent</Badge>
                          </div>
                        ))}
                      </div>
                      <div className="mt-6">
                        <h4 className="text-white font-semibold mb-3">Compliance Standards</h4>
                        <div className="flex flex-wrap gap-2">
                          {selectedProduct.compliance?.map((comp, idx) => (
                            <Badge key={idx} className="bg-blue-600">{comp}</Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>

              {/* CTA */}
              <Card className="mt-6 bg-gradient-to-r from-blue-900 to-blue-700 border-blue-600">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-white mb-3">Request Technical Quote</h3>
                  <p className="text-blue-100 mb-4">Get a customized quote with technical specifications and delivery timeline</p>
                  <Button className="w-full bg-white text-blue-900 hover:bg-gray-100" onClick={() => openRFQ(selectedProduct)}>
                    <Mail className="mr-2 h-5 w-5" /> Submit RFQ
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // RFQ Page
  const RFQPage = () => (
    <div className="min-h-screen bg-slate-950">
      <div className="bg-gradient-to-r from-blue-900 to-slate-900 py-12">
        <div className="container mx-auto px-6">
          <h1 className="text-4xl font-bold text-white mb-4">Request for Quote</h1>
          <p className="text-gray-300">Provide technical specifications for accurate quotation</p>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8 max-w-4xl">
        <Card className="bg-slate-900 border-slate-800">
          <CardContent className="p-6">
            <form onSubmit={handleRFQSubmit} className="space-y-6">
              {/* Step 1: Product & Company */}
              <div>
                <h3 className="text-xl font-semibold text-white mb-4">1. Product & Company Information</h3>
                <div className="space-y-4">
                  <div>
                    <Label className="text-gray-400">Product Name</Label>
                    <Input 
                      value={rfqForm.productName}
                      onChange={(e) => setRfqForm(prev => ({ ...prev, productName: e.target.value }))}
                      className="bg-slate-800 border-slate-700 text-white"
                      placeholder="e.g., HPHT Packer Element or describe your requirement"
                      required
                    />
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label className="text-gray-400">Company Name</Label>
                      <Input 
                        value={rfqForm.company}
                        onChange={(e) => setRfqForm(prev => ({ ...prev, company: e.target.value }))}
                        className="bg-slate-800 border-slate-700 text-white"
                        required
                      />
                    </div>
                    <div>
                      <Label className="text-gray-400">Your Name</Label>
                      <Input 
                        value={rfqForm.name}
                        onChange={(e) => setRfqForm(prev => ({ ...prev, name: e.target.value }))}
                        className="bg-slate-800 border-slate-700 text-white"
                        required
                      />
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label className="text-gray-400">Email</Label>
                      <Input 
                        type="email"
                        value={rfqForm.email}
                        onChange={(e) => setRfqForm(prev => ({ ...prev, email: e.target.value }))}
                        className="bg-slate-800 border-slate-700 text-white"
                        required
                      />
                    </div>
                    <div>
                      <Label className="text-gray-400">Phone</Label>
                      <Input 
                        value={rfqForm.phone}
                        onChange={(e) => setRfqForm(prev => ({ ...prev, phone: e.target.value }))}
                        className="bg-slate-800 border-slate-700 text-white"
                        required
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Step 2: Operating Conditions */}
              <div className="pt-6 border-t border-slate-800">
                <h3 className="text-xl font-semibold text-white mb-4">2. Operating Conditions</h3>
                <div className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label className="text-gray-400">Industry</Label>
                      <Select value={rfqForm.industry} onValueChange={(value) => setRfqForm(prev => ({ ...prev, industry: value }))}>
                        <SelectTrigger className="bg-slate-800 border-slate-700 text-white">
                          <SelectValue placeholder="Select industry" />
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
                      <Label className="text-gray-400">Application</Label>
                      <Input 
                        value={rfqForm.application}
                        onChange={(e) => setRfqForm(prev => ({ ...prev, application: e.target.value }))}
                        className="bg-slate-800 border-slate-700 text-white"
                        placeholder="e.g., Downhole completion, Hydraulic cylinder"
                      />
                    </div>
                  </div>
                  <div>
                    <Label className="text-gray-400">Media Type / Fluid Composition</Label>
                    <Input 
                      value={rfqForm.mediaType}
                      onChange={(e) => setRfqForm(prev => ({ ...prev, mediaType: e.target.value }))}
                      className="bg-slate-800 border-slate-700 text-white"
                      placeholder="e.g., Crude oil, H2S service, Natural gas, Hydraulic fluid"
                    />
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label className="text-gray-400">Temperature Range (°C)</Label>
                      <div className="flex gap-2">
                        <Input 
                          type="number"
                          value={rfqForm.temperature.min}
                          onChange={(e) => setRfqForm(prev => ({ ...prev, temperature: { ...prev.temperature, min: e.target.value } }))}
                          className="bg-slate-800 border-slate-700 text-white"
                          placeholder="Min"
                        />
                        <Input 
                          type="number"
                          value={rfqForm.temperature.max}
                          onChange={(e) => setRfqForm(prev => ({ ...prev, temperature: { ...prev.temperature, max: e.target.value } }))}
                          className="bg-slate-800 border-slate-700 text-white"
                          placeholder="Max"
                        />
                      </div>
                    </div>
                    <div>
                      <Label className="text-gray-400">Pressure (psi)</Label>
                      <Input 
                        type="number"
                        value={rfqForm.pressure}
                        onChange={(e) => setRfqForm(prev => ({ ...prev, pressure: e.target.value }))}
                        className="bg-slate-800 border-slate-700 text-white"
                        placeholder="e.g., 10000"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Step 3: Quantity & Timeline */}
              <div className="pt-6 border-t border-slate-800">
                <h3 className="text-xl font-semibold text-white mb-4">3. Quantity & Timeline</h3>
                <div className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label className="text-gray-400">Quantity Required</Label>
                      <Input 
                        value={rfqForm.quantity}
                        onChange={(e) => setRfqForm(prev => ({ ...prev, quantity: e.target.value }))}
                        className="bg-slate-800 border-slate-700 text-white"
                        placeholder="e.g., 100 units (prototype) or 10,000 units (production)"
                        required
                      />
                    </div>
                    <div>
                      <Label className="text-gray-400">Required Delivery Date</Label>
                      <Input 
                        type="date"
                        value={rfqForm.deliveryDate}
                        onChange={(e) => setRfqForm(prev => ({ ...prev, deliveryDate: e.target.value }))}
                        className="bg-slate-800 border-slate-700 text-white"
                      />
                    </div>
                  </div>
                  <div>
                    <Label className="text-gray-400">Additional Notes / Technical Requirements</Label>
                    <Textarea 
                      value={rfqForm.additionalNotes}
                      onChange={(e) => setRfqForm(prev => ({ ...prev, additionalNotes: e.target.value }))}
                      className="bg-slate-800 border-slate-700 text-white min-h-32"
                      placeholder="Any specific requirements, drawings, certifications needed, etc."
                    />
                  </div>
                </div>
              </div>

              <div className="flex gap-4 pt-6">
                <Button type="button" variant="outline" onClick={() => setCurrentView('home')} className="flex-1">
                  Cancel
                </Button>
                <Button type="submit" className="flex-1 bg-blue-600 hover:bg-blue-700">
                  Submit Quote Request
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  // Admin Dashboard
  const AdminPage = () => {
    useEffect(() => {
      if (currentView === 'admin' && !adminDataLoadedRef.current) {
        loadQuotes();
        loadStats();
        adminDataLoadedRef.current = true;
      }
      
      // Reset the ref when leaving admin view
      return () => {
        if (currentView !== 'admin') {
          adminDataLoadedRef.current = false;
        }
      };
    }, [currentView, loadQuotes, loadStats]);

    useEffect(() => {
      // Load materials and categories only once when AI wizard tab becomes active
      if (adminActiveTab === 'ai-wizard' && availableMaterials.length === 0) {
        loadMaterials();
      }
      if (adminActiveTab === 'ai-wizard' && availableCategories.length === 0) {
        loadCategories();
      }
    }, [adminActiveTab]);

    return (
      <div className="min-h-screen bg-slate-950">
        <div className="bg-gradient-to-r from-blue-900 to-slate-900 py-8">
          <div className="container mx-auto px-6">
            <h1 className="text-3xl font-bold text-white mb-2">Admin Dashboard</h1>
            <p className="text-gray-300">Manage products and quotes</p>
          </div>
        </div>

        <div className="container mx-auto px-6 py-8">
          {/* Stats */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <Card className="bg-slate-900 border-slate-800">
              <CardHeader>
                <CardTitle className="text-gray-400 text-sm">Total Products</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-white">{stats.totalProducts}</div>
              </CardContent>
            </Card>
            <Card className="bg-slate-900 border-slate-800">
              <CardHeader>
                <CardTitle className="text-gray-400 text-sm">Total Quotes</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-white">{stats.totalQuotes}</div>
              </CardContent>
            </Card>
            <Card className="bg-slate-900 border-slate-800">
              <CardHeader>
                <CardTitle className="text-gray-400 text-sm">Pending Quotes</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-blue-400">{stats.pendingQuotes}</div>
              </CardContent>
            </Card>
          </div>

          {/* Tabs */}
          <Tabs value={adminActiveTab} onValueChange={setAdminActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-3 bg-slate-900">
              <TabsTrigger value="quotes" className="data-[state=active]:bg-slate-800">Quote Requests</TabsTrigger>
              <TabsTrigger value="ai-wizard" className="data-[state=active]:bg-slate-800">🤖 AI Product Creator</TabsTrigger>
              <TabsTrigger value="products" className="data-[state=active]:bg-slate-800">Products</TabsTrigger>
            </TabsList>

            <TabsContent value="quotes">
              <Card className="bg-slate-900 border-slate-800">
                <CardHeader>
                  <CardTitle className="text-white">Recent Quote Requests</CardTitle>
                </CardHeader>
                <CardContent>
                  <ScrollArea className="h-[600px]">
                    <div className="space-y-4">
                      {quotes.length === 0 ? (
                        <div className="text-center py-20 text-gray-400">No quote requests yet</div>
                      ) : (
                        quotes.map((quote) => (
                          <Card key={quote._id} className="bg-slate-800 border-slate-700">
                            <CardHeader>
                              <div className="flex justify-between items-start">
                                <div>
                                  <CardTitle className="text-white text-lg">{quote.productName}</CardTitle>
                                  <CardDescription className="text-gray-400">{quote.company} - {quote.name}</CardDescription>
                                </div>
                                <Badge className={quote.status === 'pending' ? 'bg-yellow-600' : 'bg-green-600'}>
                                  {quote.status}
                                </Badge>
                              </div>
                            </CardHeader>
                            <CardContent>
                              <div className="grid grid-cols-2 gap-4 text-sm">
                                <div>
                                  <span className="text-gray-400">Email:</span>
                                  <span className="text-white ml-2">{quote.email}</span>
                                </div>
                                <div>
                                  <span className="text-gray-400">Phone:</span>
                                  <span className="text-white ml-2">{quote.phone}</span>
                                </div>
                                <div>
                                  <span className="text-gray-400">Industry:</span>
                                  <span className="text-white ml-2">{quote.industry}</span>
                                </div>
                                <div>
                                  <span className="text-gray-400">Quantity:</span>
                                  <span className="text-white ml-2">{quote.quantity}</span>
                                </div>
                                {quote.pressure && (
                                  <div>
                                    <span className="text-gray-400">Pressure:</span>
                                    <span className="text-white ml-2">{quote.pressure} psi</span>
                                  </div>
                                )}
                                {quote.temperature?.min && (
                                  <div>
                                    <span className="text-gray-400">Temperature:</span>
                                    <span className="text-white ml-2">{quote.temperature.min}°C to {quote.temperature.max}°C</span>
                                  </div>
                                )}
                              </div>
                              {quote.additionalNotes && (
                                <div className="mt-4 p-3 bg-slate-900 rounded">
                                  <div className="text-gray-400 text-sm mb-1">Notes:</div>
                                  <div className="text-white text-sm">{quote.additionalNotes}</div>
                                </div>
                              )}
                            </CardContent>
                          </Card>
                        ))
                      )}
                    </div>
                  </ScrollArea>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="ai-wizard">
              <Card className="bg-slate-900 border-slate-800">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Zap className="w-6 h-6 text-blue-400" />
                    AI-Powered Product Creation Wizard
                  </CardTitle>
                  <CardDescription className="text-gray-400">
                    Create professional product listings in minutes with AI assistance
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {/* Progress Steps */}
                  <div className="flex items-center justify-between mb-8">
                    {[1, 2, 3].map((step) => (
                      <div key={step} className="flex items-center">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                          aiWizardStep >= step ? 'bg-blue-600 text-white' : 'bg-slate-800 text-gray-400'
                        }`}>
                          {step}
                        </div>
                        {step < 3 && (
                          <div className={`w-32 h-1 mx-2 ${
                            aiWizardStep > step ? 'bg-blue-600' : 'bg-slate-800'
                          }`} />
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Step 1: Basic Information */}
                  {aiWizardStep === 1 && (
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
                            value={aiFormData.productName}
                            onChange={(e) => handleAiFormChange('productName', e.target.value)}
                            className="bg-slate-800 border-slate-700 text-white mt-2"
                            placeholder="e.g., High Pressure Packer Element, Heavy Duty O-Ring Set"
                          />
                        </div>

                        <div className="grid md:grid-cols-2 gap-4">
                          <div>
                            <Label className="text-gray-300 font-semibold">Material Compound *</Label>
                            <Select 
                              value={aiFormData.material} 
                              onValueChange={handleMaterialChange}
                            >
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
                            <Select 
                              value={aiFormData.category} 
                              onValueChange={(value) => handleAiFormChange('category', value)}
                            >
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
                          <Select 
                            value={aiFormData.industry} 
                            onValueChange={(value) => handleAiFormChange('industry', value)}
                          >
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
                            value={aiFormData.customNotes}
                            onChange={(e) => handleAiFormChange('customNotes', e.target.value)}
                            className="bg-slate-800 border-slate-700 text-white mt-2 min-h-24"
                            placeholder="Any specific requirements, special features, target applications..."
                          />
                        </div>
                      </div>

                      {/* Material Properties Preview */}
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
                          onClick={() => setAiWizardStep(2)}
                          disabled={!aiFormData.productName || !aiFormData.material || !aiFormData.category}
                        >
                          Continue to AI Generation
                        </Button>
                      </div>
                    </div>
                  )}

                  {/* Step 2: AI Generation */}
                  {aiWizardStep === 2 && (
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
                                <div className="text-gray-400">{aiFormData.productName}</div>
                              </div>
                            </div>
                            <div className="flex items-start gap-3">
                              <CheckCircle2 className="w-5 h-5 text-green-400 mt-0.5" />
                              <div>
                                <div className="text-white font-medium">Material</div>
                                <div className="text-gray-400">{aiFormData.material}</div>
                              </div>
                            </div>
                            <div className="flex items-start gap-3">
                              <CheckCircle2 className="w-5 h-5 text-green-400 mt-0.5" />
                              <div>
                                <div className="text-white font-medium">Category</div>
                                <div className="text-gray-400">{aiFormData.category}</div>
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
                          onClick={() => setAiWizardStep(1)}
                          disabled={aiGenerating}
                        >
                          Back
                        </Button>
                        <Button 
                          className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                          onClick={generateProductWithAI}
                          disabled={aiGenerating}
                        >
                          {aiGenerating ? (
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
                  {aiWizardStep === 3 && aiGeneratedProduct && (
                    <div className="space-y-6">
                      <div>
                        <h3 className="text-xl font-semibold text-white mb-4">Step 3: Review & Save</h3>
                        <p className="text-gray-400 mb-6">
                          Review the AI-generated content and make any adjustments before saving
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
                                <Label className="text-gray-400">Name</Label>
                                <Input
                                  value={aiGeneratedProduct.name}
                                  onChange={(e) => setAiGeneratedProduct(prev => ({ ...prev, name: e.target.value }))}
                                  className="bg-slate-900 border-slate-600 text-white mt-1"
                                />
                              </div>
                              <div>
                                <Label className="text-gray-400">SKU (Auto-generated)</Label>
                                <Input
                                  value={aiGeneratedProduct.sku}
                                  className="bg-slate-900 border-slate-600 text-white mt-1"
                                  readOnly
                                />
                              </div>
                            </CardContent>
                          </Card>

                          <Card className="bg-slate-800 border-slate-700">
                            <CardHeader>
                              <CardTitle className="text-white text-sm">Descriptions</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-2">
                              <div>
                                <Label className="text-gray-400">Short Description</Label>
                                <Textarea
                                  value={aiGeneratedProduct.shortDescription}
                                  onChange={(e) => setAiGeneratedProduct(prev => ({ ...prev, shortDescription: e.target.value }))}
                                  className="bg-slate-900 border-slate-600 text-white mt-1 min-h-20"
                                />
                              </div>
                              <div>
                                <Label className="text-gray-400">Long Description</Label>
                                <Textarea
                                  value={aiGeneratedProduct.longDescription}
                                  onChange={(e) => setAiGeneratedProduct(prev => ({ ...prev, longDescription: e.target.value }))}
                                  className="bg-slate-900 border-slate-600 text-white mt-1 min-h-32"
                                />
                              </div>
                            </CardContent>
                          </Card>

                          <Card className="bg-slate-800 border-slate-700">
                            <CardHeader>
                              <CardTitle className="text-white text-sm">Technical Specifications</CardTitle>
                            </CardHeader>
                            <CardContent className="grid md:grid-cols-2 gap-4 text-sm">
                              <div>
                                <div className="text-gray-400">Material</div>
                                <div className="text-white">{aiGeneratedProduct.material}</div>
                              </div>
                              <div>
                                <div className="text-gray-400">Hardness</div>
                                <div className="text-white">{aiGeneratedProduct.hardness}</div>
                              </div>
                              <div>
                                <div className="text-gray-400">Temperature Range</div>
                                <div className="text-white">
                                  {aiGeneratedProduct.tempRange.min}°C to {aiGeneratedProduct.tempRange.max}°C
                                </div>
                              </div>
                              <div>
                                <div className="text-gray-400">Pressure Rating</div>
                                <div className="text-white">
                                  {aiGeneratedProduct.pressureRating.value} {aiGeneratedProduct.pressureRating.unit}
                                </div>
                              </div>
                            </CardContent>
                          </Card>

                          <Card className="bg-slate-800 border-slate-700">
                            <CardHeader>
                              <CardTitle className="text-white text-sm">Applications</CardTitle>
                            </CardHeader>
                            <CardContent>
                              <div className="flex flex-wrap gap-2">
                                {aiGeneratedProduct.applications.map((app, idx) => (
                                  <Badge key={idx} variant="outline" className="text-blue-400 border-blue-500">
                                    {app}
                                  </Badge>
                                ))}
                              </div>
                            </CardContent>
                          </Card>

                          <Card className="bg-slate-800 border-slate-700">
                            <CardHeader>
                              <CardTitle className="text-white text-sm">Chemical Resistance</CardTitle>
                            </CardHeader>
                            <CardContent>
                              <div className="flex flex-wrap gap-2">
                                {aiGeneratedProduct.chemicalResistance.map((chem, idx) => (
                                  <Badge key={idx} className="bg-green-700">
                                    {chem}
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
                                {aiGeneratedProduct.seoKeywords?.map((keyword, idx) => (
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
                          onClick={() => setAiWizardStep(2)}
                        >
                          Back
                        </Button>
                        <Button 
                          className="flex-1 bg-green-600 hover:bg-green-700"
                          onClick={saveAIProduct}
                        >
                          <CheckCircle2 className="w-4 h-4 mr-2" />
                          Save Product
                        </Button>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="products">
              <Card className="bg-slate-900 border-slate-800">
                <CardHeader>
                  <CardTitle className="text-white">Product Management</CardTitle>
                  <CardDescription className="text-gray-400">Manage product catalog</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-20 text-gray-400">
                    Product management features coming soon.
                    <br />
                    Current products: {stats.totalProducts}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    );
  };

  // Navigation
  const Navigation = () => (
    <nav className="bg-slate-900 border-b border-slate-800 sticky top-0 z-50">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <button onClick={() => setCurrentView('home')} className="text-white font-bold text-xl hover:text-blue-400 transition-colors">
              SATINDARPAL RUBBER
            </button>
            <div className="hidden md:flex gap-6">
              <button onClick={() => setCurrentView('home')} className={`text-sm ${currentView === 'home' ? 'text-blue-400' : 'text-gray-400 hover:text-white'}`}>
                Home
              </button>
              <button onClick={() => setCurrentView('products')} className={`text-sm ${currentView === 'products' ? 'text-blue-400' : 'text-gray-400 hover:text-white'}`}>
                Products
              </button>
              <button onClick={() => setCurrentView('rfq')} className={`text-sm ${currentView === 'rfq' ? 'text-blue-400' : 'text-gray-400 hover:text-white'}`}>
                Request Quote
              </button>
              <button onClick={() => setCurrentView('admin')} className={`text-sm ${currentView === 'admin' ? 'text-blue-400' : 'text-gray-400 hover:text-white'}`}>
                Admin
              </button>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Badge variant="outline" className="text-blue-400 border-blue-500">
              <Award className="w-4 h-4 mr-1" /> ISO 9001:2015
            </Badge>
          </div>
        </div>
      </div>
    </nav>
  );

  return (
    <div className="min-h-screen">
      <Navigation />
      {currentView === 'home' && <HomePage />}
      {currentView === 'products' && <ProductsPage />}
      {currentView === 'product-detail' && <ProductDetailPage />}
      {currentView === 'rfq' && <RFQPage />}
      {currentView === 'admin' && <AdminPage />}

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-slate-800 py-12">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-white font-bold text-lg mb-4">Satindarpal Rubber Products</h3>
              <p className="text-gray-400 text-sm">Leading manufacturer of industrial rubber sealing solutions since 2008.</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Quick Links</h4>
              <div className="space-y-2">
                <button onClick={() => setCurrentView('products')} className="block text-gray-400 hover:text-blue-400 text-sm">Products</button>
                <button onClick={() => setCurrentView('rfq')} className="block text-gray-400 hover:text-blue-400 text-sm">Request Quote</button>
              </div>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Industries</h4>
              <div className="space-y-2 text-sm text-gray-400">
                <div>Oil & Gas</div>
                <div>Automotive</div>
                <div>Petrochemical</div>
                <div>Cementing</div>
              </div>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Contact</h4>
              <div className="space-y-3 text-sm text-gray-400">
                <div className="flex items-start gap-2">
                  <Phone className="w-4 h-4 mt-1 text-blue-400" />
                  <div>
                    <div>+91-9825-093-591</div>
                    <div>+91-9825-098-591</div>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Mail className="w-4 h-4 mt-1 text-blue-400" />
                  <div>info@satindarpal.com</div>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 mt-1 text-blue-400" />
                  <div>Gujarat, India</div>
                </div>
              </div>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-800 text-center text-gray-400 text-sm">
            © 2024 Satindarpal Rubber Products. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}