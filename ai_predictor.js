class SupplyDisruptionPredictor {
  predict(supplies) {
    // Demo logic: high risk for certain suppliers, items, or delivery dates
    return supplies.map(s => {
      const supply = s._doc || s; // Handle both mongoose documents and plain objects
      
      // Safe access to supplier_name with null check
      const supplierName = (supply.supplier_name || '').toLowerCase();
      const itemName = (supply.item_name || '').toLowerCase();
      
      // Risk assessment logic
      let risk = 'Low';
      
      // High risk conditions
      if (supplierName.includes('slow') || 
          supplierName.includes('delayed') ||
          itemName.includes('critical') ||
          itemName.includes('urgent') ||
          supply.priority === 'critical' ||
          supply.priority === 'high') {
        risk = 'High';
      }
      
      // Medium risk conditions
      else if (supplierName.includes('unreliable') ||
               supply.priority === 'medium' ||
               supply.status === 'delayed') {
        risk = 'Medium';
      }
      
      return {
        ...supply,
        risk: risk
      };
    });
  }
}

module.exports = SupplyDisruptionPredictor;