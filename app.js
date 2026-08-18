// Tab switching logic
const navLinks = document.querySelectorAll('.nav-link');
const tabContents = document.querySelectorAll('.tab-content');

function switchTab(tabId) {
    navLinks.forEach(link => {
        if (link.dataset.tab === tabId) {
            link.classList.add('active', 'text-white', 'border-b-2', 'border-purple-500');
            link.classList.remove('text-zinc-400', 'border-transparent');
        } else {
            link.classList.remove('active', 'text-white', 'border-b-2', 'border-purple-500');
            link.classList.add('text-zinc-400', 'border-transparent');
        }
    });

    tabContents.forEach(content => {
        if (content.id === tabId) {
            content.classList.remove('hidden');
            // small fade in animation
            content.classList.add('animate-fade-in');
        } else {
            content.classList.add('hidden');
            content.classList.remove('animate-fade-in');
        }
    });
}

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        switchTab(link.dataset.tab);
    });
});

// Mock Data logic for Robux and Capes
const robuxData = [
    { name: '1,000 Robux', price: '$6.00', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/Robux_Icon.svg/512px-Robux_Icon.svg.png' },
    { name: '2,000 Robux', price: '$12.00', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/Robux_Icon.svg/512px-Robux_Icon.svg.png' },
    { name: '5,000 Robux', price: '$28.00', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/Robux_Icon.svg/512px-Robux_Icon.svg.png' },
    { name: '10,000 Robux', price: '$50.00', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/Robux_Icon.svg/512px-Robux_Icon.svg.png' }
];

const capesData = [
    { name: 'Moonlight Cape - Classic', price: '$15.00', desc: 'The classic glowing moonlight cape.', image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=400&h=200' },
    { name: 'Moonlight Cape - Crimson', price: '$18.00', desc: 'A deep crimson variant of the moonlight cape.', image: 'https://images.unsplash.com/photo-1509909756405-be0199881695?auto=format&fit=crop&q=80&w=400&h=200' },
    { name: 'Moonlight Cape - Void', price: '$25.00', desc: 'Absorbs all light, dark as the void.', image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&q=80&w=400&h=200' }
];

function renderMockData(containerId, data, isCape = false) {
    const container = document.getElementById(containerId);
    let html = '';
    data.forEach(item => {
        html += `
            <div class="card overflow-hidden group">
                <div class="h-40 w-full overflow-hidden bg-zinc-900 relative flex items-center justify-center">
                    ${isCape 
                        ? `<img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-300 group-hover:scale-105 transform">`
                        : `<img src="${item.image}" alt="${item.name}" class="w-20 h-20 object-contain drop-shadow-[0_0_15px_rgba(255,255,255,0.2)] group-hover:scale-110 transition-transform duration-300">`
                    }
                    <div class="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                </div>
                <div class="p-5">
                    <h3 class="text-white font-semibold text-lg mb-1">${item.name}</h3>
                    ${isCape ? `<p class="text-sm text-zinc-400 mb-4 line-clamp-2">${item.desc}</p>` : ''}
                    <div class="flex justify-between items-center mt-4">
                        <span class="text-lg font-bold text-green-400">${item.price}</span>
                        <button class="bg-purple-600 hover:bg-purple-500 text-white px-4 py-2 rounded-md font-medium text-sm transition-colors shadow-[0_0_10px_rgba(147,51,234,0.3)] hover:shadow-[0_0_15px_rgba(147,51,234,0.5)]">Purchase</button>
                    </div>
                </div>
            </div>
        `;
    });
    container.innerHTML = html;
}

renderMockData('robux-container', robuxData);
renderMockData('capes-container', capesData, true);

// Fetch Steam Data
async function fetchSteamData() {
    const steamContainer = document.getElementById('steam-container');
    const loadingText = document.getElementById('steam-loading');
    try {
        const response = await fetch('/api/steam-prices');
        const data = await response.json();
        
        steamContainer.innerHTML = '';
        loadingText.style.display = 'none';

        for (const appId in data) {
            if (data[appId].success) {
                const game = data[appId].data;
                const priceStr = game.price_overview ? game.price_overview.final_formatted : (game.is_free ? 'Free to Play' : 'N/A');
                const image = game.header_image;
                const desc = game.short_description || '';
                
                steamContainer.innerHTML += `
                    <div class="card overflow-hidden group flex flex-col h-full">
                        <div class="h-40 w-full overflow-hidden bg-zinc-900 relative">
                            <img src="${image}" alt="${game.name}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
                            <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
                            <div class="absolute bottom-3 left-4 flex gap-2">
                                <span class="bg-black/60 backdrop-blur-sm border border-zinc-700 text-xs px-2 py-1 rounded text-zinc-300">Steam AppID: ${appId}</span>
                            </div>
                        </div>
                        <div class="p-5 flex-grow flex flex-col justify-between">
                            <div>
                                <h3 class="text-white font-semibold text-lg mb-2">${game.name}</h3>
                                <p class="text-xs text-zinc-400 line-clamp-2 mb-4" title="${desc}">${desc}</p>
                            </div>
                            <div class="flex justify-between items-center mt-auto border-t border-zinc-800 pt-4">
                                <span class="text-lg font-bold ${priceStr === 'Free to Play' ? 'text-zinc-300' : 'text-green-400'}">${priceStr}</span>
                                <button class="bg-zinc-800 hover:bg-zinc-700 text-white px-4 py-2 rounded-md font-medium text-sm transition-colors border border-zinc-700 hover:border-zinc-500">View on Steam</button>
                            </div>
                        </div>
                    </div>
                `;
            }
        }
    } catch (error) {
        console.error("Failed to load Steam data", error);
        loadingText.textContent = "Failed to load Steam prices. Please try again later.";
    }
}

// Initialize
fetchSteamData();
