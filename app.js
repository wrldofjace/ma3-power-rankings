/* app.js — Nairobi Street Catalog Engine */
const API_URL = 'http://localhost:3000/api';

// 1. Initial Load
document.addEventListener('DOMContentLoaded', () => {
    fetchGallery();
});

// 2. Fetch and Render Catalog
async function fetchGallery() {
    const container = document.getElementById('catalog');
    try {
        const response = await fetch(`${API_URL}/gallery`);
        const data = await response.json();
        
        if (data.length === 0) {
            container.innerHTML = `<p style="color:gray; grid-column: 1/-1; text-align:center;">The streets are empty. Be the first to post.</p>`;
            return;
        }

        container.innerHTML = data.map(m => `
            <div class="ma3-card">
                <div class="ma3-img-container">
                    <img src="${m.image_url || 'https://via.placeholder.com/600x400?text=No+Photo'}" alt="${m.name}">
                </div>
                <div class="ma3-content">
                    <span class="ma3-route-tag">Route ${m.route_code}</span>
                    <h2 class="ma3-name">${m.name}</h2>
                    <p class="ma3-description">${m.description || 'No description provided.'}</p>
                </div>
            </div>
        `).join('');
        
    } catch (error) {
        console.error("Fetch error:", error);
        container.innerHTML = `<p style="color:red; grid-column: 1/-1; text-align:center;">Could not connect to the server.</p>`;
    }
}

// 3. Submit New Entry
async function submitMa3() {
    // Collect Data
    const payload = {
        name: document.getElementById('name').value.trim(),
        route: document.getElementById('route').value.trim(),
        tagline: document.getElementById('tagline').value.trim(),
        description: document.getElementById('description').value.trim(),
        image_url: document.getElementById('image_url').value.trim()
    };

    // Simple Validation
    if (!payload.name || !payload.route) {
        alert("Please provide at least a Name and Route.");
        return;
    }

    try {
        const response = await fetch(`${API_URL}/submit`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        if (response.ok) {
            closeModal();
            fetchGallery(); // Refresh the grid
            clearForm();
        }
    } catch (error) {
        alert("Submission failed. Check if server is running.");
    }
}

// 4. UI Helpers
function toggleModal(show) {
    document.getElementById('modal-overlay').style.display = show ? 'block' : 'none';
}

function closeModal() { toggleModal(false); }

function clearForm() {
    ['name', 'route', 'tagline', 'description', 'image_url'].forEach(id => {
        document.getElementById(id).value = '';
    });
}