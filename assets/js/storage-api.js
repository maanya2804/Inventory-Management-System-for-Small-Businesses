// Storage functions using Python backend API
let inventoryCache = null;
let ordersCache = null;
let usersCache = null;

// Cache management
function clearCache() {
    inventoryCache = null;
    ordersCache = null;
    usersCache = null;
}

// Inventory functions
async function getInventory() {
    if (inventoryCache) return inventoryCache;
    try {
        inventoryCache = await apiService.getInventory();
        return inventoryCache;
    } catch (error) {
        console.error('Failed to fetch inventory:', error);
        return [];
    }
}

async function saveInventory(items) {
    // Note: This would need an update endpoint in the backend
    inventoryCache = items;
    return true;
}

// Orders functions
async function getOrders() {
    if (ordersCache) return ordersCache;
    try {
        ordersCache = await apiService.getOrders();
        return ordersCache;
    } catch (error) {
        console.error('Failed to fetch orders:', error);
        return [];
    }
}

async function createOrder({customer, itemId, qty}) {
    try {
        const result = await apiService.createOrder({
            customer,
            itemId,
            qty
        });
        
        // Clear cache to force refresh
        ordersCache = null;
        inventoryCache = null;
        
        return {ok: true, order: result};
    } catch (error) {
        console.error('Failed to create order:', error);
        return {ok: false, error: error.message};
    }
}

// Users functions
async function getUsers() {
    if (usersCache) return usersCache;
    try {
        usersCache = await apiService.getUsers();
        return usersCache;
    } catch (error) {
        console.error('Failed to fetch users:', error);
        return [];
    }
}

// Stats functions
async function getStats() {
    try {
        return await apiService.getStats();
    } catch (error) {
        console.error('Failed to fetch stats:', error);
        return {
            totalProducts: 0,
            totalStock: 0,
            totalOrders: 0,
            totalRevenue: 0,
            lowStockItems: 0
        };
    }
}

// Sales summary
async function getSalesSummary() {
    const orders = await getOrders();
    const revenue = orders.reduce((s, o) => s + (Number(o.total) || 0), 0);
    const totalOrders = orders.length;
    const byDay = {};
    
    for (const o of orders) {
        const day = (o.createdAt || "").slice(0, 10) || "unknown";
        byDay[day] = (byDay[day] || 0) + (Number(o.total) || 0);
    }
    
    const daily = Object.entries(byDay)
        .sort((a, b) => b[0].localeCompare(a[0]))
        .map(([day, total]) => ({day, total}));
    
    return {revenue, totalOrders, daily};
}

// Utility functions
function formatCurrency(n) {
    const v = Number(n) || 0;
    return "₹" + v.toFixed(2);
}

// Make functions globally available
window.getInventory = getInventory;
window.saveInventory = saveInventory;
window.getOrders = getOrders;
window.createOrder = createOrder;
window.getUsers = getUsers;
window.getStats = getStats;
window.getSalesSummary = getSalesSummary;
window.formatCurrency = formatCurrency;
window.clearCache = clearCache;
