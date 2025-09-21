// Carbon Calculator Rules
const carbonCalculationRules = {
  // Transport activities (CO2 reduction per km)
  "sustainable-transport": {
    "bus": 0.5,
    "train": 0.5,
    "walking": 1.0,
    "cycling": 1.0,
    "electric-vehicle": 0.3,
    "carpooling": 0.7,
    "metro": 0.4,
    "default": 0.5
  },
  
  // Recycling activities (CO2 reduction per kg)
  "recycling": {
    "paper": 1.5,
    "plastic": 2.0,
    "glass": 0.5,
    "metal": 2.5,
    "electronics": 3.0,
    "cardboard": 1.2,
    "default": 1.5
  },
  
  // Energy saving activities (CO2 reduction per kWh or hour)
  "energy-saving": {
    "solar-energy": 0.8, // per kWh
    "led-bulbs": 0.1, // per hour
    "energy-efficient-appliances": 0.5, // per hour
    "unplugging-devices": 0.2, // per hour
    "natural-lighting": 0.3, // per hour
    "default": 0.5
  },
  
  // Water conservation (CO2 reduction per liter saved)
  "water-conservation": {
    "rainwater-harvesting": 0.001, // per liter
    "fix-leaks": 0.001, // per liter
    "efficient-irrigation": 0.001, // per liter
    "water-recycling": 0.002, // per liter
    "default": 0.001
  },
  
  // Tree planting (CO2 reduction per tree - annual absorption)
  "tree-planting": {
    "sapling": 22, // per tree
    "mature-tree": 48, // per tree
    "fruit-tree": 25, // per tree
    "default": 22
  },
  
  // Waste reduction (CO2 reduction per kg)
  "waste-reduction": {
    "composting": 0.5, // per kg
    "food-waste-reduction": 3.3, // per kg
    "reusable-products": 2.0, // per item
    "bulk-buying": 1.0, // per kg packaging saved
    "default": 1.0
  },
  
  // Clean-up activities (CO2 reduction per kg collected)
  "clean-up": {
    "plastic-cleanup": 2.0, // per kg
    "general-cleanup": 1.0, // per kg
    "beach-cleanup": 1.5, // per kg
    "park-cleanup": 1.2, // per kg
    "default": 1.0
  },
  
  // Other environmental activities
  "other": {
    "default": 1.0
  }
};

const calculateCarbonImpact = (category, subcategory, quantity, unit) => {
  try {
    // Get the rules for the category
    const categoryRules = carbonCalculationRules[category];
    if (!categoryRules) {
      // Default calculation for unknown categories
      return quantity * 1.0;
    }
    
    // Get the specific rule or use default
    const multiplier = categoryRules[subcategory] || categoryRules.default || 1.0;
    
    // Calculate carbon impact (positive = CO2 reduction)
    const carbonImpact = quantity * multiplier;
    
    // Round to 2 decimal places
    return Math.round(carbonImpact * 100) / 100;
  } catch (error) {
    console.error("Error calculating carbon impact:", error);
    return quantity * 1.0; // Default fallback
  }
};

const getCategoryDetails = (category) => {
  const details = {
    "sustainable-transport": {
      name: "Sustainable Transport",
      unit: "km",
      subcategories: ["bus", "train", "walking", "cycling", "electric-vehicle", "carpooling", "metro"],
      description: "Distance traveled using eco-friendly transportation"
    },
    "recycling": {
      name: "Recycling",
      unit: "kg",
      subcategories: ["paper", "plastic", "glass", "metal", "electronics", "cardboard"],
      description: "Weight of materials recycled"
    },
    "energy-saving": {
      name: "Energy Saving",
      unit: "kWh/hours",
      subcategories: ["solar-energy", "led-bulbs", "energy-efficient-appliances", "unplugging-devices", "natural-lighting"],
      description: "Energy saved or efficient usage time"
    },
    "water-conservation": {
      name: "Water Conservation",
      unit: "liters",
      subcategories: ["rainwater-harvesting", "fix-leaks", "efficient-irrigation", "water-recycling"],
      description: "Amount of water saved"
    },
    "tree-planting": {
      name: "Tree Planting",
      unit: "trees",
      subcategories: ["sapling", "mature-tree", "fruit-tree"],
      description: "Number of trees planted"
    },
    "waste-reduction": {
      name: "Waste Reduction",
      unit: "kg",
      subcategories: ["composting", "food-waste-reduction", "reusable-products", "bulk-buying"],
      description: "Amount of waste reduced or diverted"
    },
    "clean-up": {
      name: "Clean-up Activity",
      unit: "kg",
      subcategories: ["plastic-cleanup", "general-cleanup", "beach-cleanup", "park-cleanup"],
      description: "Weight of waste collected and disposed properly"
    },
    "other": {
      name: "Other Environmental Activity",
      unit: "units",
      subcategories: [],
      description: "Other environmental activities"
    }
  };
  
  return details[category] || details.other;
};

module.exports = {
  carbonCalculationRules,
  calculateCarbonImpact,
  getCategoryDetails
};