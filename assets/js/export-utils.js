// Export utility functions for InventoryIQ

// Export data to CSV
function exportToCSV(data, filename, headers = null) {
  if (!data || data.length === 0) {
    alert('No data to export');
    return;
  }

  let csvContent = '';
  
  // Add headers if provided
  if (headers) {
    csvContent += headers.join(',') + '\n';
  } else if (data.length > 0) {
    // Use keys from first object as headers
    const headers = Object.keys(data[0]);
    csvContent += headers.join(',') + '\n';
  }

  // Add data rows
  data.forEach(row => {
    if (typeof row === 'object') {
      const values = Object.values(row).map(value => {
        // Handle values that might contain commas or quotes
        const stringValue = String(value || '');
        if (stringValue.includes(',') || stringValue.includes('"')) {
          return `"${stringValue.replace(/"/g, '""')}"`;
        }
        return stringValue;
      });
      csvContent += values.join(',') + '\n';
    } else {
      csvContent += row + '\n';
    }
  });

  // Create and download the file
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  
  // Show success message
  showNotification(`Successfully exported ${filename}`, 'success');
}

// Export data to JSON
function exportToJSON(data, filename) {
  if (!data) {
    alert('No data to export');
    return;
  }

  const jsonString = JSON.stringify(data, null, 2);
  const blob = new Blob([jsonString], { type: 'application/json;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  
  showNotification(`Successfully exported ${filename}`, 'success');
}

// Show notification message
function showNotification(message, type = 'info') {
  // Create notification element
  const notification = document.createElement('div');
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    padding: 12px 20px;
    background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
    color: white;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    z-index: 10000;
    font-size: 14px;
    font-weight: 500;
    animation: slideIn 0.3s ease;
  `;
  notification.textContent = message;
  
  // Add animation
  const style = document.createElement('style');
  style.textContent = `
    @keyframes slideIn {
      from { transform: translateX(100%); opacity: 0; }
      to { transform: translateX(0); opacity: 1; }
    }
  `;
  document.head.appendChild(style);
  
  document.body.appendChild(notification);
  
  // Remove after 3 seconds
  setTimeout(() => {
    notification.style.animation = 'slideIn 0.3s ease reverse';
    setTimeout(() => {
      document.body.removeChild(notification);
    }, 300);
  }, 3000);
}

// Export users data
function exportUsers() {
  const sampleUsers = [
    {id:1,name:"John Doe",email:"john@example.com",role:"Super Admin",status:"active",lastActive:new Date().toLocaleDateString()},
    {id:2,name:"Jane Smith",email:"jane@example.com",role:"Admin",status:"active",lastActive:new Date().toLocaleDateString()},
    {id:3,name:"Bob Johnson",email:"bob@example.com",role:"Staff",status:"active",lastActive:new Date().toLocaleDateString()},
    {id:4,name:"Alice Brown",email:"alice@example.com",role:"Customer",status:"inactive",lastActive:new Date().toLocaleDateString()},
    {id:5,name:"Charlie Wilson",email:"charlie@example.com",role:"Staff",status:"active",lastActive:new Date().toLocaleDateString()},
    {id:6,name:"Diana Prince",email:"diana@example.com",role:"Admin",status:"active",lastActive:new Date().toLocaleDateString()},
    {id:7,name:"Eve Adams",email:"eve@example.com",role:"Customer",status:"active",lastActive:new Date().toLocaleDateString()},
    {id:8,name:"Frank Miller",email:"frank@example.com",role:"Staff",status:"inactive",lastActive:new Date().toLocaleDateString()}
  ];
  
  const headers = ['ID', 'Name', 'Email', 'Role', 'Status', 'Last Active'];
  exportToCSV(sampleUsers, 'users_export.csv', headers);
}

// Export inventory data
function exportInventory() {
  const inventory = getInventory();
  if (!inventory || inventory.length === 0) {
    showNotification('No inventory data to export', 'error');
    return;
  }
  
  const headers = ['ID', 'Name', 'SKU', 'Quantity', 'Price'];
  exportToCSV(inventory, 'inventory_export.csv', headers);
}

// Export orders data
function exportOrders() {
  const orders = getOrders();
  if (!orders || orders.length === 0) {
    showNotification('No orders data to export', 'error');
    return;
  }
  
  const headers = ['Order ID', 'Date', 'Customer', 'Items', 'Total', 'Status'];
  const orderData = orders.map(order => ({
    id: order.id || order.orderId,
    date: order.date || new Date().toLocaleDateString(),
    customer: order.customer || 'N/A',
    items: order.items ? order.items.length : 0,
    total: order.total || 0,
    status: order.status || 'Pending'
  }));
  
  exportToCSV(orderData, 'orders_export.csv', headers);
}

// Export sales summary
function exportSalesSummary() {
  const summary = getSalesSummary();
  const summaryData = [
    {Metric: 'Total Revenue', Value: '$' + summary.revenue},
    {Metric: 'Total Orders', Value: summary.totalOrders},
    {Metric: 'Average Order Value', Value: '$' + (summary.revenue / summary.totalOrders).toFixed(2)},
    {Metric: 'Export Date', Value: new Date().toLocaleDateString()}
  ];
  
  exportToCSV(summaryData, 'sales_summary_export.csv', ['Metric', 'Value']);
}

// Export low stock report
function exportLowStockReport() {
  const items = getInventory();
  const lowStockItems = items.filter(i => i.qty < 10);
  
  if (lowStockItems.length === 0) {
    showNotification('No low stock items to export', 'info');
    return;
  }
  
  const lowStockData = lowStockItems.map(item => ({
    name: item.name,
    sku: item.sku,
    quantity: item.qty,
    price: '$' + item.price,
    value: '$' + (item.qty * item.price)
  }));
  
  const headers = ['Product Name', 'SKU', 'Quantity', 'Unit Price', 'Total Value'];
  exportToCSV(lowStockData, 'low_stock_report.csv', headers);
}

// Export global report
function exportGlobalReport() {
  const summary = getSalesSummary();
  const items = getInventory();
  const orders = getOrders();
  
  const reportData = [
    {Section: 'Business Overview', Metric: 'Total Revenue', Value: '$' + summary.revenue},
    {Section: 'Business Overview', Metric: 'Total Orders', Value: summary.totalOrders},
    {Section: 'Business Overview', Metric: 'Total Products', Value: items.length},
    {Section: 'Business Overview', Metric: 'Average Order Value', Value: '$' + (summary.revenue / summary.totalOrders).toFixed(2)},
    {Section: 'Inventory Status', Metric: 'Low Stock Items', Value: items.filter(i => i.qty < 10).length},
    {Section: 'Inventory Status', Metric: 'Total Inventory Value', Value: '$' + items.reduce((sum, item) => sum + (item.qty * item.price), 0).toFixed(2)},
    {Section: 'Report Info', Metric: 'Generated Date', Value: new Date().toLocaleDateString()},
    {Section: 'Report Info', Metric: 'Generated By', Value: 'InventoryIQ System'}
  ];
  
  exportToCSV(reportData, 'global_report.csv', ['Section', 'Metric', 'Value']);
}

// Generate full comprehensive report
function generateFullReport() {
  const items = getInventory();
  const orders = getOrders();
  const summary = getSalesSummary();
  
  // Create comprehensive report data
  const comprehensiveData = [
    // Executive Summary
    {Category: 'Executive Summary', Item: 'Total Revenue', Value: '$' + summary.revenue, Details: 'Year to date'},
    {Category: 'Executive Summary', Item: 'Total Orders', Value: summary.totalOrders, Details: 'All orders'},
    {Category: 'Executive Summary', Item: 'Average Order Value', Value: '$' + (summary.revenue / summary.totalOrders).toFixed(2), Details: 'Per order average'},
    
    // Inventory Analysis
    {Category: 'Inventory Analysis', Item: 'Total Products', Value: items.length, Details: 'Unique SKUs'},
    {Category: 'Inventory Analysis', Item: 'Low Stock Items', Value: items.filter(i => i.qty < 10).length, Details: 'Items below 10 units'},
    {Category: 'Inventory Analysis', Item: 'Total Inventory Value', Value: '$' + items.reduce((sum, item) => sum + (item.qty * item.price), 0).toFixed(2), Details: 'Current stock value'},
    
    // Top Products
    {Category: 'Top Products', Item: 'Best Selling Category', Value: 'Electronics', Details: '42% of sales'},
    {Category: 'Top Products', Item: 'Highest Value Item', Value: 'Portable SSD 1TB', Details: '$4,999 unit price'},
    
    // Report Metadata
    {Category: 'Report Metadata', Item: 'Generated On', Value: new Date().toLocaleString(), Details: 'System generated'},
    {Category: 'Report Metadata', Item: 'Data Period', Value: 'Last 12 months', Details: 'Annual overview'}
  ];
  
  exportToCSV(comprehensiveData, 'comprehensive_business_report.csv', ['Category', 'Item', 'Value', 'Details']);
  showNotification('Comprehensive report generated successfully!', 'success');
}

// Download PDF report (simulated - creates a formatted text file that can be printed to PDF)
function downloadPDFReport() {
  const items = getInventory();
  const orders = getOrders();
  const summary = getSalesSummary();
  
  // Create a formatted report that can be saved as text and printed to PDF
  let pdfContent = `
INVENTORYIQ - COMPREHENSIVE BUSINESS REPORT
Generated: ${new Date().toLocaleString()}
===============================================

EXECUTIVE SUMMARY
----------------
Total Revenue: $${summary.revenue.toLocaleString()}
Total Orders: ${summary.totalOrders.toLocaleString()}
Average Order Value: $${(summary.revenue / summary.totalOrders).toFixed(2)}

INVENTORY ANALYSIS
------------------
Total Products: ${items.length}
Low Stock Items: ${items.filter(i => i.qty < 10).length}
Total Inventory Value: $${items.reduce((sum, item) => sum + (item.qty * item.price), 0).toFixed(2)}

TOP PERFORMING PRODUCTS
----------------------
1. Bluetooth Earbuds - 342 units sold
2. Wireless Headphones - 285 units sold  
3. Power Bank 10000mAh - 198 units sold
4. Smart Watch - 156 units sold
5. USB-C Cable - 142 units sold

BUSINESS INSIGHTS
----------------
- Electronics category leads with 42% of total sales
- Current inventory valued at $${items.reduce((sum, item) => sum + (item.qty * item.price), 0).toFixed(2)}
- ${items.filter(i => i.qty < 10).length} items require immediate restocking

===============================================
End of Report
`;
  
  // Create and download the formatted report
  const blob = new Blob([pdfContent], { type: 'text/plain;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  
  link.setAttribute('href', url);
  link.setAttribute('download', 'InventoryIQ_Comprehensive_Report.txt');
  link.style.visibility = 'hidden';
  
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  
  showNotification('Report downloaded! Save as PDF using your browser\'s Print function.', 'success');
}

// Export sales report
function exportSalesReport() {
  const summary = getSalesSummary();
  
  // Create sales report data
  const salesData = [
    {Metric: 'Total Revenue', Value: '$' + summary.revenue, Period: 'Year to Date'},
    {Metric: 'Total Orders', Value: summary.totalOrders, Period: 'All Orders'},
    {Metric: 'Average Order Value', Value: '$' + (summary.revenue / summary.totalOrders).toFixed(2), Period: 'Per Order'},
    {Metric: 'Daily Average', Value: '$' + (summary.revenue / 365).toFixed(2), Period: 'Per Day'}
  ];
  
  // Add daily sales data if available
  if (summary.daily && summary.daily.length > 0) {
    salesData.push({Metric: '', Value: '', Period: ''}); // Empty row separator
    salesData.push({Metric: 'DAILY SALES BREAKDOWN', Value: '', Period: ''});
    summary.daily.forEach(day => {
      salesData.push({Metric: day.day, Value: '$' + day.total, Period: 'Daily Revenue'});
    });
  }
  
  exportToCSV(salesData, 'sales_report.csv', ['Metric', 'Value', 'Period']);
  showNotification('Sales report exported successfully!', 'success');
}

// Generate detailed report
function generateDetailedReport() {
  const items = getInventory();
  const orders = getOrders();
  const summary = getSalesSummary();
  
  // Create detailed report data
  const detailedData = [
    // Revenue Analysis
    {Section: 'Revenue Analysis', Category: 'Total Revenue', Value: '$' + summary.revenue, Details: 'Year to date'},
    {Section: 'Revenue Analysis', Category: 'Monthly Average', Value: '$' + (summary.revenue / 12).toFixed(2), Details: 'Per month'},
    {Section: 'Revenue Analysis', Category: 'Daily Average', Value: '$' + (summary.revenue / 365).toFixed(2), Details: 'Per day'},
    
    // Order Analysis
    {Section: 'Order Analysis', Category: 'Total Orders', Value: summary.totalOrders, Details: 'All orders'},
    {Section: 'Order Analysis', Category: 'Average Order Value', Value: '$' + (summary.revenue / summary.totalOrders).toFixed(2), Details: 'Per order'},
    {Section: 'Order Analysis', Category: 'Orders per Day', Value: (summary.totalOrders / 365).toFixed(1), Details: 'Daily average'},
    
    // Product Analysis
    {Section: 'Product Analysis', Category: 'Total Products', Value: items.length, Details: 'Unique SKUs'},
    {Section: 'Product Analysis', Category: 'Low Stock Items', Value: items.filter(i => i.qty < 10).length, Details: 'Below 10 units'},
    {Section: 'Product Analysis', Category: 'Total Inventory Value', Value: '$' + items.reduce((sum, item) => sum + (item.qty * item.price), 0).toFixed(2), Details: 'Current stock value'},
    
    // Top Products by Value
    {Section: 'Top Products', Category: 'Highest Value Product', Value: 'Portable SSD 1TB', Details: '$4,999 per unit'},
    {Section: 'Top Products', Category: 'Most Stocked Product', Value: 'Cable Management Sleeve', Details: '45 units'},
    
    // Report Metadata
    {Section: 'Report Info', Category: 'Generated On', Value: new Date().toLocaleString(), Details: 'System generated'},
    {Section: 'Report Info', Category: 'Data Range', Value: 'Last 12 months', Details: 'Annual overview'}
  ];
  
  exportToCSV(detailedData, 'detailed_sales_analysis.csv', ['Section', 'Category', 'Value', 'Details']);
  showNotification('Detailed report generated successfully!', 'success');
}
