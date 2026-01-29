// Material Intelligence Database
// Auto-fill properties based on material selection

export const materialDatabase = {
  'HNBR': {
    fullName: 'Hydrogenated Nitrile Butadiene Rubber',
    hardnessRange: { min: 70, max: 90, typical: 85 },
    tempRange: { min: -40, max: 165, unit: '°C' },
    pressureRating: { typical: 10000, max: 15000, unit: 'psi' },
    chemicalResistance: ['H2S', 'CO2', 'Crude Oil', 'Natural Gas', 'Amines', 'Hydrocarbons'],
    applications: ['High Pressure Sealing', 'Downhole Tools', 'Sour Gas Service', 'High Temperature'],
    compliance: ['API', 'NACE MR0175', 'ISO 23936'],
    industries: ['Oil & Gas', 'Upstream', 'Petrochemical'],
    features: ['Excellent heat resistance', 'Superior chemical resistance', 'High tensile strength', 'Sour gas compatible'],
    limitations: ['Higher cost', 'Moderate low temperature flexibility'],
    color: 'Black',
    density: '1.0 g/cm³'
  },
  'NBR': {
    fullName: 'Nitrile Butadiene Rubber (Buna-N)',
    hardnessRange: { min: 60, max: 80, typical: 70 },
    tempRange: { min: -40, max: 100, unit: '°C' },
    pressureRating: { typical: 3000, max: 5000, unit: 'psi' },
    chemicalResistance: ['Petroleum Oils', 'Hydraulic Fluids', 'Water', 'Aliphatic Hydrocarbons', 'Diesel Fuel'],
    applications: ['Hydraulic Systems', 'General Purpose Sealing', 'Fuel Systems', 'Pneumatic Systems'],
    compliance: ['AS568', 'ISO 3601', 'ASTM D2000'],
    industries: ['Automotive', 'Heavy Manufacturing', 'Petrochemical'],
    features: ['Good oil resistance', 'Cost-effective', 'Wide availability', 'Good mechanical properties'],
    limitations: ['Poor ozone resistance', 'Limited heat resistance', 'Not suitable for polar solvents'],
    color: 'Black',
    density: '1.0 g/cm³'
  },
  'FKM': {
    fullName: 'Fluorocarbon (Viton)',
    hardnessRange: { min: 70, max: 90, typical: 75 },
    tempRange: { min: -20, max: 230, unit: '°C' },
    pressureRating: { typical: 5000, max: 10000, unit: 'psi' },
    chemicalResistance: ['Hydrocarbons', 'H2S', 'CO2', 'Acids', 'Solvents', 'Fuels', 'Oils'],
    applications: ['High Temperature Sealing', 'Chemical Processing', 'Automotive Engine', 'Oil Field Equipment'],
    compliance: ['API', 'ISO 9001:2015', 'ASTM D2000'],
    industries: ['Oil & Gas', 'Automotive', 'Chemical Processing'],
    features: ['Excellent chemical resistance', 'High temperature capability', 'Low compression set', 'Long service life'],
    limitations: ['High cost', 'Poor low temperature flexibility', 'Attacked by amines'],
    color: 'Black/Brown',
    density: '1.8 g/cm³'
  },
  'EPDM': {
    fullName: 'Ethylene Propylene Diene Monomer',
    hardnessRange: { min: 50, max: 80, typical: 60 },
    tempRange: { min: -50, max: 150, unit: '°C' },
    pressureRating: { typical: 2000, max: 3000, unit: 'psi' },
    chemicalResistance: ['Water', 'Steam', 'Phosphate Esters', 'Ketones', 'Alcohols', 'Brake Fluids'],
    applications: ['Water Systems', 'Steam Applications', 'Brake Systems', 'Cooling Systems'],
    compliance: ['FDA CFR 21', 'ISO 9001:2015', 'REACH', 'ASTM D2000'],
    industries: ['Automotive', 'Food & Beverage', 'HVAC'],
    features: ['Excellent weather resistance', 'Good steam resistance', 'Excellent electrical properties', 'Low cost'],
    limitations: ['Poor oil resistance', 'Not suitable for petroleum products'],
    color: 'Black',
    density: '0.86 g/cm³'
  },
  'FFKM': {
    fullName: 'Perfluoroelastomer (Kalrez)',
    hardnessRange: { min: 70, max: 90, typical: 80 },
    tempRange: { min: -15, max: 320, unit: '°C' },
    pressureRating: { typical: 7000, max: 10000, unit: 'psi' },
    chemicalResistance: ['All Acids', 'All Bases', 'All Solvents', 'Steam', 'Amines', 'Aggressive Chemicals'],
    applications: ['Extreme Chemical Resistance', 'High Temperature Sealing', 'Semiconductor', 'Pharmaceutical'],
    compliance: ['FDA CFR 21', 'USP Class VI', 'ISO 9001:2015'],
    industries: ['Chemical Processing', 'Pharmaceutical', 'Semiconductor'],
    features: ['Universal chemical resistance', 'Extreme temperature capability', 'Zero outgassing', 'Long service life'],
    limitations: ['Very high cost', 'Limited availability'],
    color: 'Black/Brown',
    density: '1.95 g/cm³'
  },
  'Silicone': {
    fullName: 'Silicone Rubber (VMQ)',
    hardnessRange: { min: 40, max: 80, typical: 60 },
    tempRange: { min: -60, max: 230, unit: '°C' },
    pressureRating: { typical: 1500, max: 2500, unit: 'psi' },
    chemicalResistance: ['Water', 'Animal Fats', 'Vegetable Oils', 'Ozone', 'UV Light'],
    applications: ['Food Grade Applications', 'Medical Devices', 'Extreme Temperature', 'Electrical Insulation'],
    compliance: ['FDA CFR 21', 'USP Class VI', 'ISO 10993', 'REACH'],
    industries: ['Food & Beverage', 'Medical', 'Pharmaceutical', 'Aerospace'],
    features: ['Excellent temperature range', 'Biocompatible', 'Excellent flexibility', 'UV resistant'],
    limitations: ['Poor mechanical strength', 'Poor oil resistance', 'High gas permeability'],
    color: 'Translucent/Red',
    density: '1.1 g/cm³'
  },
  'Neoprene': {
    fullName: 'Chloroprene Rubber (CR)',
    hardnessRange: { min: 50, max: 80, typical: 65 },
    tempRange: { min: -40, max: 120, unit: '°C' },
    pressureRating: { typical: 2500, max: 4000, unit: 'psi' },
    chemicalResistance: ['Refrigerants', 'Ammonia', 'Mild Acids', 'Animal Fats', 'Vegetable Oils'],
    applications: ['HVAC Systems', 'Refrigeration', 'General Purpose', 'Wire & Cable'],
    compliance: ['ASTM D2000', 'ISO 9001:2015'],
    industries: ['HVAC', 'Refrigeration', 'Automotive', 'Construction'],
    features: ['Good weather resistance', 'Flame resistant', 'Good physical properties', 'Moderate cost'],
    limitations: ['Moderate oil resistance', 'Limited to moderate temperatures'],
    color: 'Black',
    density: '1.23 g/cm³'
  },
  'AFLAS': {
    fullName: 'Tetrafluoroethylene/Propylene (TFE/P)',
    hardnessRange: { min: 70, max: 85, typical: 75 },
    tempRange: { min: -10, max: 230, unit: '°C' },
    pressureRating: { typical: 8000, max: 12000, unit: 'psi' },
    chemicalResistance: ['H2S', 'Amines', 'Steam', 'Hot Water', 'Alkaline Solutions', 'Acids'],
    applications: ['Sour Gas Service', 'Geothermal', 'High Temperature Steam', 'Amine Systems'],
    compliance: ['API', 'NACE MR0175', 'ISO 23936'],
    industries: ['Oil & Gas', 'Geothermal', 'Chemical Processing'],
    features: ['Excellent amine resistance', 'High temperature capability', 'Sour gas resistant', 'Low compression set'],
    limitations: ['Very high cost', 'Limited availability', 'Poor cold flexibility'],
    color: 'Black',
    density: '1.8 g/cm³'
  }
};

export const categoryDatabase = {
  'Packer Elements': {
    typicalApplications: ['Downhole Completion', 'Well Intervention', 'Cementing Operations', 'Zonal Isolation'],
    commonSizes: ['4-1/2" to 13-3/8" casing sizes', 'Custom sizes available'],
    keyFeatures: ['High pressure rating', 'Temperature resistant', 'Compression set resistant'],
    testingRequired: ['Pressure testing', 'Temperature cycling', 'Chemical compatibility']
  },
  'O-Rings': {
    typicalApplications: ['Hydraulic Cylinders', 'Valve Seals', 'Pump Seals', 'Static & Dynamic Sealing'],
    commonSizes: ['AS568 Standard (Dash -001 to -475)', 'Metric sizes', 'Custom dimensions'],
    keyFeatures: ['Cost-effective', 'Wide size range', 'Easy installation'],
    testingRequired: ['Dimensional verification', 'Hardness testing', 'Material verification']
  },
  'Gaskets': {
    typicalApplications: ['Flange Sealing', 'Pressure Vessels', 'Piping Systems', 'Valve Bonnets'],
    commonSizes: ['ANSI flange sizes', 'Custom shapes', 'Full face & ring type'],
    keyFeatures: ['Conformability', 'Chemical resistance', 'Temperature tolerance'],
    testingRequired: ['Compression testing', 'Leak testing', 'Chemical resistance']
  },
  'Swab Cups': {
    typicalApplications: ['Well Swabbing', 'Fluid Recovery', 'Wellbore Cleaning', 'Production Testing'],
    commonSizes: ['2-3/8" to 7" tubing sizes', 'Bonded & molded types'],
    keyFeatures: ['Abrasion resistant', 'Fabric reinforced', 'Bi-directional sealing'],
    testingRequired: ['Abrasion testing', 'Pressure testing', 'Dimensional accuracy']
  },
  'Cementing Plugs': {
    typicalApplications: ['Primary Cementing', 'Remedial Cementing', 'Plug & Abandon', 'Casing Operations'],
    commonSizes: ['4-1/2" to 13-3/8" casing', 'Top & bottom plugs'],
    keyFeatures: ['Pressure differential capability', 'Wiper fins', 'Rupture disc'],
    testingRequired: ['Pressure testing', 'Dimensional verification', 'Material compatibility']
  },
  'Diaphragms': {
    typicalApplications: ['Diaphragm Valves', 'Metering Pumps', 'Pneumatic Actuators', 'Pressure Regulators'],
    commonSizes: ['Custom sizes per drawing', 'Fabric reinforced options'],
    keyFeatures: ['Flexible design', 'Chemical resistant', 'Long service life'],
    testingRequired: ['Flex fatigue testing', 'Pressure cycling', 'Chemical resistance']
  },
  'Wiper Rings': {
    typicalApplications: ['Hydraulic Cylinders', 'Pneumatic Systems', 'Rod Sealing', 'Contamination Prevention'],
    commonSizes: ['Standard metric & imperial', 'Custom dimensions'],
    keyFeatures: ['Debris removal', 'Low friction', 'Abrasion resistant'],
    testingRequired: ['Wear testing', 'Pressure testing', 'Friction coefficient']
  },
  'Gas Lift Valves': {
    typicalApplications: ['Artificial Lift', 'Gas Injection', 'Production Optimization', 'Well Stimulation'],
    commonSizes: ['1" to 2" valve sizes', 'Custom pressure ratings'],
    keyFeatures: ['Precision operation', 'Chemical resistant', 'High cycle life'],
    testingRequired: ['Pressure testing', 'Cycle testing', 'Leak testing']
  },
  'Specialized Components': {
    typicalApplications: ['Custom Industrial Applications', 'OEM Requirements', 'Specialized Equipment'],
    commonSizes: ['Per customer specifications', 'Engineered designs'],
    keyFeatures: ['Custom engineered', 'Application specific', 'Technical support available'],
    testingRequired: ['Application specific testing', 'Performance validation', 'Quality control']
  }
};

export function getMaterialProperties(material) {
  return materialDatabase[material] || null;
}

export function getCategoryProperties(category) {
  return categoryDatabase[category] || null;
}

export function getAllMaterials() {
  return Object.keys(materialDatabase);
}

export function getAllCategories() {
  return Object.keys(categoryDatabase);
}