// 1. Initialize the Map
const map = L.map('map').setView([31.50650812631174, 35.09072750039012], 16);

// 2. Add the Esri Satellite Tile Layer
const esriWorldImagery = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
    attribution: 'Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community'
}).addTo(map);


// ---------------------------------------------------------
// 7. NEW: Get User Location and Add Marker
// ---------------------------------------------------------

