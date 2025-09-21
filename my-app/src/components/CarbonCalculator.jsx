import { useState, useEffect } from "react";

const CarbonCalculator = ({ category, quantity, onCarbonUpdate }) => {
  const [impact, setImpact] = useState(0);

  useEffect(() => {
    if (category && quantity > 0) {
      const carbonImpact = quantity * 2.5;
      setImpact(carbonImpact);
      onCarbonUpdate(carbonImpact);
    } else {
      setImpact(0);
      onCarbonUpdate(0);
    }
  }, [category, quantity]);

  return category ? (
    <div className="bg-green-50 p-4 rounded-lg border border-green-200">
      <h3 className="font-semibold text-green-800 mb-2">🌱 Carbon Impact Calculator</h3>
      <div className="text-center">
        <div className="text-2xl font-bold text-green-600">
          {impact.toFixed(2)} kg CO₂ saved
        </div>
        <p className="text-sm text-gray-600 mt-1">
          Environmental impact of your activity
        </p>
      </div>
    </div>
  ) : null;
};

export default CarbonCalculator;