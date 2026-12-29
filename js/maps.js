// Contact page: the venue maps, drawn with the Leaflet library.
// Each map's title, address and position are set in contact.html, on its
// <div class="map"> element.

const redMarker = L.icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png',
  iconRetinaUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
  shadowAnchor: [12, 41]
});

function createMap(element) {
  const { title, address, lat, lon } = element.dataset;
  const position = [Number(lat), Number(lon)];
  const directionsUrl = 'https://www.google.com/maps?q=' + encodeURIComponent(address);
  const openDirections = () => window.open(directionsUrl, '_blank');

  const map = L.map(element).setView(position, 15);

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; OpenStreetMap contributors'
  }).addTo(map);

  // Clicking the map or its marker opens Google Maps
  map.on('click', openDirections);
  L.marker(position, { icon: redMarker })
    .addTo(map)
    .bindPopup(`<strong>${title}</strong><br>${address}`)
    .on('click', openDirections);

  // Address card in the top right corner
  const infoCard = L.control({ position: 'topright' });
  infoCard.onAdd = () => {
    const card = L.DomUtil.create('div', 'map-info');
    card.innerHTML = `
      <h4>${title}</h4>
      <div>${address}</div>
      <a class="directions" href="${directionsUrl}" target="_blank" rel="noopener">Directions</a>
    `;
    L.DomEvent.disableClickPropagation(card);
    return card;
  };
  infoCard.addTo(map);
}

document.querySelectorAll('.map').forEach(createMap);
