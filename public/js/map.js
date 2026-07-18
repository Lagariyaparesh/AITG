
const map = L.map('map').setView([22.6708, 72.5724], 9); 

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);

if (typeof locationStr !== 'undefined' && locationStr) {
    // Free Geocoding with Nominatim
    fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(locationStr)}`)
        .then(response => response.json())
        .then(data => {
            if (data && data.length > 0) {
                const lat = data[0].lat;
                const lon = data[0].lon;
                map.setView([lat, lon], 12);
                L.marker([lat, lon]).addTo(map)
                    .bindPopup(locationStr)
                    .openPopup();
            } else {
                console.warn("Location not found via geocoding, using default center.");
                L.marker([22.6708, 72.5724]).addTo(map)
                    .bindPopup("Default Location: " + locationStr)
                    .openPopup();
            }
        })
        .catch(err => {
            console.error("Geocoding error:", err);
            L.marker([22.6708, 72.5724]).addTo(map)
                .bindPopup("Map Error")
                .openPopup();
        });
}
