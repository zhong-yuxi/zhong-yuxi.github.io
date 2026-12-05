<link rel="stylesheet" href="/css/stove-wall.css">

<div id="stage-1" class="container-fluid px-0 text-center my-5 breakout-width">
  <h3 class="fw-bold mb-5" style="font-family: 'MyJost', sans-serif; color: #008b8b;">Choose a stove you like.</h3>
  
  <div class="row justify-content-center g-4">
    <div class="col-12 col-md-4">
      <button type="button" class="stove-choice" data-stove="stove1">
        <img src="stove1-preview.webp" class="img-fluid w-100 rounded-2 shadow stove-option" alt="Stove 1" width="864" height="1152">
      </button>
    </div>
    <div class="col-12 col-md-4">
      <button type="button" class="stove-choice" data-stove="stove2">
        <img src="stove2-preview.webp" class="img-fluid w-100 rounded-2 shadow stove-option" alt="Stove 2" width="864" height="1152">
      </button>
    </div>
    <div class="col-12 col-md-4">
      <button type="button" class="stove-choice" data-stove="stove3">
        <img src="stove3-preview.webp" class="img-fluid w-100 rounded-2 shadow stove-option" alt="Stove 3" width="864" height="1152">
      </button>
    </div>
  </div>
</div>

<div id="stage-2" class="container-fluid px-0 d-none my-4">
  <div class="stove-explorer">
    <div class="stove-toolbar">
      <button id="stove-back" type="button" class="btn btn-sm btn-outline-secondary">&larr; Back to Stoves</button>
      <p class="stove-hint fw-bold">✨ Click the circle to explore the details you want to know.</p>
    </div>
    <div class="stove-frame">
      <img id="main-enlarged-img" class="img-fluid rounded-4 shadow" alt="" width="4284" height="5712">
      <div id="hotspots-container"></div>
    </div>
    <div id="stove-motif-summary" class="stove-motif-summary" hidden>
      <h2 id="stove-motif-title" class="stove-motif-title fs-5 fw-bold"></h2>
      <p id="stove-motif-caption" class="stove-caption">The photographs below show other examples of the motif marked on the stove wall.</p>
    </div>
    <div id="detail-images-container" class="stove-gallery" role="region" aria-labelledby="stove-motif-title" aria-describedby="stove-motif-caption" hidden></div>
  </div>
</div>

<style>
#paige-site-title,
#paige-site-title a,
#paige-site-description {
    display: none !important;
}

#paige-site-header {
    margin-top: 2rem !important;
}

@font-face {
    font-family: 'MyJost';
    src: url('/fonts/Jost-Regular.ttf') format('truetype');
    font-weight: normal;
    font-style: normal;
}

#paige-site-menu a {
    font-family: 'MyJost', sans-serif !important;
    color: #008b8b !important;
    font-weight: 500 !important;
    letter-spacing: 0.05em !important;
    transition: color 0.2s ease-in-out, opacity 0.2s ease-in-out;
}

#paige-site-menu a:hover {
    color: #66cdcd !important;
}

#paige-site-menu a:active {
    color: #004d4d !important;
}

#paige-site-menu a.active,
#paige-site-menu a[aria-current="page"] {
    color: #004d4d !important;
    font-weight: 700 !important;
}

.stove-option { cursor: pointer; transition: transform 0.3s ease, box-shadow 0.3s ease; }
.stove-option:hover { transform: translateY(-5px) scale(1.02); box-shadow: 0 10px 20px rgba(0,0,0,0.2) !important; }
.hotspot-circle {
position: absolute; width: 60px; height: 60px; background: rgba(255, 255, 255, 0.2);
border: 2px solid #24F1FF; border-radius: 50%; transform: translate(-50%, -50%);
cursor: pointer; box-shadow: 0 0 0 0 rgba(36, 241, 255, 0.7); animation: pulse 2s infinite; transition: background 0.3s ease;
}
.hotspot-circle:hover { background: rgba(36, 241, 255, 0.8); }
@keyframes pulse {
0% { box-shadow: 0 0 0 0 rgba(36, 241, 255, 0.7); }
70% { box-shadow: 0 0 0 15px rgba(36, 241, 255, 0); }
100% { box-shadow: 0 0 0 0 rgba(36, 241, 255, 0); }
}
@media (prefers-color-scheme: dark) {
#stage-1 h3 { color: #24F1FF !important; }
}

.breakout-width {
  width: 90vw !important;
  max-width: 1600px !important;
  position: relative;
  left: 50%;
  transform: translateX(-50%);
}

@media (max-width: 768px) {
  .breakout-width {
    width: 95vw !important;
  }
}
</style>

<script type="application/json" id="stove-motif-titles">
{
  "cat": "Stove Cat",
  "kirtimukha": "Kirtimukha, the face of majesty",
  "stovegod": "Stove God",
  "nehulay": "Nehulay",
  "snow-lion": "Snow Lion"
}
</script>
<script src="/js/stove-wall.js" defer></script>
