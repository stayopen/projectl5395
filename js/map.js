// Project 5395 - Interactive Route Map
// Using Leaflet.js

// Initialize map when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  // Check if map element exists
  const mapElement = document.getElementById('map');
  if (!mapElement) return;

  // Initialize the map centered on California
  const map = L.map('map', {
    center: [38.5, -120.5],
    zoom: 6,
    scrollWheelZoom: true,
    dragging: true,
    zoomControl: true
  });

  // Add OpenStreetMap tile layer
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    maxZoom: 19
  }).addTo(map);

  // Define locations with coordinates
  const locations = {
    theDalles: {
      coords: [45.5945, -121.1787],
      name: 'The Dalles Dam',
      description: 'Columbia River - Project Source',
      type: 'source'
    },
    sacramento: {
      coords: [38.5816, -121.4944],
      name: 'Sacramento',
      description: 'Major waypoint on US-5 corridor',
      type: 'waypoint'
    },
    bakersfield: {
      coords: [35.3733, -119.0187],
      name: 'Bakersfield',
      description: 'Central Valley waypoint',
      type: 'waypoint'
    },
    losAngeles: {
      coords: [34.0522, -118.2437],
      name: 'Los Angeles',
      description: 'Primary destination city',
      type: 'destination'
    },
    bishop: {
      coords: [37.3614, -118.3950],
      name: 'Bishop',
      description: 'US-395 corridor waypoint',
      type: 'waypoint'
    },
    reno: {
      coords: [39.5296, -119.8138],
      name: 'Reno',
      description: 'Nevada waypoint on US-395',
      type: 'waypoint'
    },
    lasVegas: {
      coords: [36.1699, -115.1398],
      name: 'Las Vegas',
      description: 'Destination city',
      type: 'destination'
    }
  };

  // Custom marker icons
  const sourceIcon = L.divIcon({
    className: 'custom-marker',
    html: '<div style="background-color: #1e3a8a; width: 20px; height: 20px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 5px rgba(0,0,0,0.3);"></div>',
    iconSize: [20, 20],
    iconAnchor: [10, 10]
  });

  const destinationIcon = L.divIcon({
    className: 'custom-marker',
    html: '<div style="background-color: #e67e22; width: 20px; height: 20px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 5px rgba(0,0,0,0.3);"></div>',
    iconSize: [20, 20],
    iconAnchor: [10, 10]
  });

  const waypointIcon = L.divIcon({
    className: 'custom-marker',
    html: '<div style="background-color: #3498db; width: 16px; height: 16px; border-radius: 50%; border: 2px solid white; box-shadow: 0 2px 5px rgba(0,0,0,0.3);"></div>',
    iconSize: [16, 16],
    iconAnchor: [8, 8]
  });

  // Add markers with popups
  Object.keys(locations).forEach(key => {
    const loc = locations[key];
    let icon;

    if (loc.type === 'source') {
      icon = sourceIcon;
    } else if (loc.type === 'destination') {
      icon = destinationIcon;
    } else {
      icon = waypointIcon;
    }

    const marker = L.marker(loc.coords, { icon: icon })
      .addTo(map)
      .bindPopup(`<strong>${loc.name}</strong><br>${loc.description}`);
  });

  // Define route paths
  // US-5 Route: The Dalles → Sacramento → Bakersfield → Los Angeles
  const us5Route = [
    locations.theDalles.coords,
    [43.6, -122.5],  // Intermediate point in Oregon
    [42.0, -122.3],  // Southern Oregon
    [40.5, -122.2],  // Northern California
    locations.sacramento.coords,
    [37.0, -120.5],  // Central Valley
    locations.bakersfield.coords,
    [35.0, -119.0],  // Approaching LA
    locations.losAngeles.coords
  ];

  // US-395 Route: Sacramento → Bishop → Reno → Las Vegas
  const us395Route = [
    locations.sacramento.coords,
    [38.8, -120.0],  // Sierra foothills
    [38.2, -119.3],  // Eastern Sierra
    locations.bishop.coords,
    [38.5, -119.0],  // Toward Reno
    locations.reno.coords,
    [38.5, -117.5],  // Nevada
    [37.5, -116.5],  // Southern Nevada
    locations.lasVegas.coords
  ];

  // Draw routes with different colors
  const routeStyle = {
    color: '#2980b9',
    weight: 4,
    opacity: 0.7
  };

  const us5Line = L.polyline(us5Route, {
    ...routeStyle,
    color: '#2980b9'
  }).addTo(map);
  us5Line.bindPopup('<strong>US Route 5 Corridor</strong><br>The Dalles to Los Angeles');

  const us395Line = L.polyline(us395Route, {
    ...routeStyle,
    color: '#27ae60'
  }).addTo(map);
  us395Line.bindPopup('<strong>US Route 395 Corridor</strong><br>Eastern route to Las Vegas');

  // Fit map to show all routes
  const allPoints = [...us5Route, ...us395Route];
  const bounds = L.latLngBounds(allPoints);
  map.fitBounds(bounds, { padding: [50, 50] });

  // Add keyboard navigation info for accessibility
  const mapContainer = document.getElementById('map');
  mapContainer.setAttribute('tabindex', '0');
  mapContainer.setAttribute('role', 'application');
  mapContainer.setAttribute('aria-label', 'Interactive map showing Project 5395 route. Use arrow keys to pan, plus and minus keys to zoom.');

  // Add scale control
  L.control.scale({
    imperial: true,
    metric: true
  }).addTo(map);

  console.log('Project 5395 route map initialized successfully');
});
