/**
 * Product listview component
 * Dynamically generates a responsive product list with Tailwind CSS
 */

// Sample product data generator
const generateSampleProducts = () => {
    const productNames = [
        "Wireless Headphones", 
        "Smart Watch Series 5", 
        "Bluetooth Speaker", 
        "4K Action Camera", 
        "Laptop Backpack", 
        "Mechanical Keyboard", 
        "Gaming Mouse", 
        "USB-C Hub", 
        "Portable SSD 1TB", 
        "Smart LED Bulb"
    ];
    
    const products = [];
    
    for (let i = 0; i < 10; i++) {
        products.push({
            id: i + 1,
            name: productNames[i],
            price: Math.floor(Math.random() * 200) + 29, // Random price between 29 and 228
            availability: Math.random() > 0.3 // 70% chance of being available
        });
    }
    
    return products;
};

// Function to show product ID in a popup
const showProductId = (productId) => {
    alert(`Product ID: ${productId}`);
};

// Main function to render the listview
const renderListView = () => {
    const container = document.getElementById('listview-container');
    const products = generateSampleProducts();
    
    if (!container) return;
    
    // Clear loading message
    container.innerHTML = '';
    
    // Create the listview structure
    const listview = document.createElement('div');
    listview.className = 'divide-y divide-gray-700';
    
    // --- Column Labels (hidden on mobile, visible on desktop) ---
    const labelsRow = document.createElement('div');
    labelsRow.className = 'hidden sm:grid grid-cols-12 gap-4 px-6 py-4 bg-gray-900/80 text-xs font-medium text-gray-400 uppercase tracking-wider border-b border-gray-700';
    labelsRow.innerHTML = `
        <div class="col-span-5">Product Name</div>
        <div class="col-span-3">Price</div>
        <div class="col-span-3">Availability</div>
        <div class="col-span-1 text-right">Action</div>
    `;
    listview.appendChild(labelsRow);
    
    // --- Product Rows ---
    products.forEach(product => {
        const row = document.createElement('div');
        row.className = 'grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-4 px-6 py-5 hover:bg-gray-700/30 transition-colors duration-150';
        
        // Mobile layout (simplified) + Desktop layout (full)
        // Using responsive classes to show/hide elements
        
        // Product name - prominent on mobile, normal on desktop
        const nameCell = document.createElement('div');
        nameCell.className = 'sm:col-span-5 flex flex-col sm:block';
        nameCell.innerHTML = `
            <span class="text-blue-400 font-medium text-lg sm:text-base">${product.name}</span>
            <span class="sm:hidden text-gray-400 text-sm mt-1">
                ${product.availability 
                    ? '<span class="text-green-400">● In Stock</span>' 
                    : '<span class="text-red-400">● Out of Stock</span>'}
            </span>
        `;
        row.appendChild(nameCell);
        
        // Price - hidden on mobile (shown in mobile compact view via nameCell? better to show clearly)
        // For better UX, we'll show price on mobile in a separate line
        const priceCell = document.createElement('div');
        priceCell.className = 'sm:col-span-3 flex justify-between sm:block';
        priceCell.innerHTML = `
            <span class="sm:hidden text-gray-400 text-sm">Price:</span>
            <span class="text-white font-mono">$${product.price.toFixed(2)}</span>
        `;
        row.appendChild(priceCell);
        
        // Availability - hidden on mobile (since we show dot next to name)
        const availabilityCell = document.createElement('div');
        availabilityCell.className = 'sm:col-span-3 hidden sm:block';
        availabilityCell.innerHTML = product.availability 
            ? '<span class="text-green-400 font-medium">● In Stock</span>' 
            : '<span class="text-red-400 font-medium">● Out of Stock</span>';
        row.appendChild(availabilityCell);
        
        // Button cell
        const buttonCell = document.createElement('div');
        buttonCell.className = 'sm:col-span-1 flex justify-end items-center mt-2 sm:mt-0';
        
        const button = document.createElement('button');
        button.id = `btn-${product.id}`;
        button.className = 'product-btn bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium py-2 px-4 rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 focus:ring-offset-gray-800';
        button.textContent = 'View';
        button.setAttribute('aria-label', `View product ${product.id}`);
        
        // Add click event
        button.addEventListener('click', (e) => {
            e.stopPropagation();
            showProductId(product.id);
        });
        
        buttonCell.appendChild(button);
        row.appendChild(buttonCell);
        
        listview.appendChild(row);
    });
    
    container.appendChild(listview);
    
    // Add a small summary
    const summary = document.createElement('div');
    summary.className = 'px-6 py-3 bg-gray-900/60 text-gray-400 text-xs border-t border-gray-700 flex justify-between items-center';
    summary.innerHTML = `
        <span>Showing ${products.length} products</span>
        <span class="text-gray-500">${products.filter(p => p.availability).length} available</span>
    `;
    container.appendChild(summary);
};

// Initialize when DOM is fully loaded
document.addEventListener('DOMContentLoaded', () => {
    // Small delay to simulate loading (optional, but shows the loading message)
    setTimeout(() => {
        renderListView();
    }, 300); // 300ms delay for effect
});