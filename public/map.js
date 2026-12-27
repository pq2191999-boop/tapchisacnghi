"use strict";

const mapPlaces = [
  { id: 32, name: "Đình Chèm", image: 3, coordinates: [105.7742, 21.0941], side: "left", stop: 1 },
  { id: 31, name: "Đa Hòa", image: 3, coordinates: [105.9264, 20.8814], side: "right", stop: 2 },
  { id: 34, name: "Làng So", image: 2, coordinates: [105.6770, 20.9751], side: "right" },
  { id: 29, name: "Phủ Dầy", image: 1, coordinates: [106.0778, 20.3609], side: "right" },
  { id: 30, name: "Kiếp Bạc", image: 3, coordinates: [106.3276, 21.1511], side: "right" },
  { id: 35, name: "Cổ Loa", image: 3, coordinates: [105.8733, 21.1131], side: "right" },
  { id: 33, name: "Cù lao Phố", image: 3, coordinates: [106.8355, 10.9287], side: "right" }
];

const mapViews = {
  river: { title: "Tuyến rước nước", bounds: [105.65, 20.78, 106.07, 21.18], grid: .05 },
  north: { title: "Bắc Bộ", bounds: [105.43, 20.16, 106.67, 21.43], grid: .1 },
  country: { title: "Việt Nam", bounds: [97.0, 7, 117, 24.1], grid: 2 }
};

const mapState = { view: "river", place: mapPlaces[0] };

function mapPosition(coordinates, view) {
  const [west, south, east, north] = mapViews[view].bounds;
  const [longitude, latitude] = coordinates;
  return [(longitude - west) / (east - west), (north - latitude) / (north - south)];
}

function mapLocationStyle(coordinates) {
  const [x, y] = mapPosition(coordinates, mapState.view);
  return `--map-x:${x * 100}%;--map-y:${y * 100}%`;
}

function mapPoint(place) {
  return `<button type="button" class="map-point map-point-${place.side}${place.stop ? " map-point-route" : ""}" data-map-place="${place.id}" aria-pressed="${place === mapState.place}" style="${mapLocationStyle(place.coordinates)}">
    <span class="map-dot" aria-hidden="true">${place.stop || ""}</span><span class="map-point-name">${esc(place.name)}</span>
  </button>`;
}

function mapPlot() {
  const view = mapState.view;
  const visible = mapPlaces.filter(place => view === "river" ? place.stop : view === "north" ? place.id !== 33 : place.id === 33);
  const northCluster = view === "country" ? `<button type="button" class="map-point map-point-right map-cluster" data-map-view="north" aria-label="Mở bản đồ Bắc Bộ, 6 địa danh" style="${mapLocationStyle([105.89, 20.92])}">
    <span class="map-dot" aria-hidden="true">6</span><span class="map-point-name">Bắc Bộ</span></button>` : "";
  return `<canvas class="map-canvas" width="960" height="720" aria-hidden="true"></canvas>
    ${view==="river" ? '<svg class="flow-line" viewBox="0 0 960 720" preserveAspectRatio="none" aria-hidden="true"><path d="M284 155Q312 493 632 538" fill="none" stroke="#b3452f" stroke-width="4" stroke-dasharray="13 10"/></svg>' : ""}
    <span class="map-north-mark" aria-hidden="true">↑<br>Bắc</span>
    ${view === "river" ? `<span class="map-water-label" aria-hidden="true" style="${mapLocationStyle([105.965, 21.053])}">Sông Hồng</span>` : ""}
    ${northCluster}${visible.map(mapPoint).join("")}`;
}

function mapPlaceCard(place) {
  const article = articles.find(item => item.id === place.id);
  return `<figure>
    ${heritagePhoto(article, place.image, `Phóng to ảnh ${place.name}`)}
    <figcaption>${esc(imageCaption(article, place.image))}</figcaption>
  </figure>
  <div class="map-place-copy">
    <p class="eyebrow">${place.stop ? `Tuyến rước nước · Điểm ${place.stop} / 2` : esc(article.genre)}</p>
    <h2>${esc(place.name)}</h2><p>${esc(shortLeads[place.id])}</p>
    <div class="map-place-actions">
      <button class="pinShow" data-qr-pin="${place.id}">${tr('Mã QR & chỉ đường','QR & directions')}</button>
      <a class="view-link" href="#/nghe/${article.slug}">Thuyết minh di tích ↗</a><a class="map-story" href="${articlePath(article)}">Đọc bài <span aria-hidden="true">↗</span></a>
      ${place.id === 32 ? `<a class="view-link" href="${articlePath(article)}/video">Xem video rước nước <span aria-hidden="true">↗</span></a>` : ""}
      ${place.stop ? `<button class="bare map-next-stop" type="button" data-map-place="${place.id === 32 ? 31 : 32}">${place.id === 32 ? "Tiếp đến Đa Hòa" : "Về đình Chèm"}</button>` : ""}
    </div>
  </div>`;
}

function drawHeritageMap(canvas, view) {
  if (!canvas?.isConnected) return;
  const context = canvas.getContext("2d");
  const { width, height } = canvas;
  const { bounds, grid } = mapViews[view];
  const [west, south, east, north] = bounds;
  const pixel = coordinate => {
    const [x, y] = mapPosition(coordinate, view);
    return [x * width, y * height];
  };
  function trace(points) {
    context.beginPath();
    context.moveTo(...pixel(points[0]));
    for (const point of points.slice(1)) context.lineTo(...pixel(point));
  }
  context.fillStyle = "#e5ede3";
  context.fillRect(0, 0, width, height);
  for (const [polygons, color] of [[heritageGeography.land, "#e6ddc3"], [heritageGeography.vietnam, "#f6edd4"]]) {
    context.fillStyle = color;
    for (const polygon of polygons) {
      trace(polygon);
      context.closePath();
      context.fill();
    }
  }
  context.strokeStyle = "#93764725";
  context.lineWidth = 1;
  for (let x = Math.ceil(west / grid) * grid; x < east; x += grid) {
    trace([[x, south], [x, north]]);
    context.stroke();
  }
  for (let y = Math.ceil(south / grid) * grid; y < north; y += grid) {
    trace([[west, y], [east, y]]);
    context.stroke();
  }
  if (view !== "country") {
    context.strokeStyle = "#679987";
    context.lineWidth = view === "river" ? 5 : 3;
    context.lineJoin = "round";
    for (const line of heritageGeography.river) {
      trace(line);
      context.stroke();
    }
  }
}
function heritageMap(slug,inline=false,state=null) {
  const place=mapPlaces.find(p=>state ? p.id===state.geo : storyById(p.id).slug===slug)||mapPlaces[0];
  mapState.view=state?.view || (place.stop?"river":place.id===33?"country":"north");
  mapState.place=place;
  requestAnimationFrame(() => drawHeritageMap(main.querySelector(".map-canvas"), mapState.view));
  return `<div class="${inline?'map-home':'shell section'} heritage-map">
    <header class="heritage-map-header">
      <div>${inline?`<h2><a href="${mapPath(place.id)}">Bản đồ di sản</a></h2>`:'<a class="view-link" href="#/">Trang chủ</a><h1>Bản đồ di sản</h1>'}
      <p>Chọn một điểm trên bản đồ để đọc câu chuyện của vùng đất ấy.</p></div>
      ${passLink()}
    </header>
    <div class="map-views" role="group" aria-label="Phạm vi bản đồ">
      ${Object.entries(mapViews).map(([key, view]) => `<button type="button" data-map-view="${key}" aria-pressed="${key === mapState.view}">${esc(view.title)}</button>`).join("")}
    </div>
    <div class="heritage-map-grid">
      <div class="map-landscape">
        <div class="map-plot" role="group" aria-label="Chọn địa danh trên bản đồ">${mapPlot()}</div>
        <p class="map-key"><span data-map-route-key ${mapState.view!=="river"?"hidden":""}><i aria-hidden="true"></i> Tuyến kể chuyện nối hai lễ rước nước</span><a href="https://www.naturalearthdata.com/" target="_blank" rel="noopener noreferrer">Nền bản đồ · Natural Earth</a></p>
      </div>
      <section class="map-place-card" aria-label="Tư liệu địa danh" aria-live="polite">${mapPlaceCard(mapState.place)}</section>
    </div>
    <div class="map-place-index" role="group" aria-label="Tất cả bảy địa danh">
      ${mapPlaces.map(place => `<button type="button" data-map-place="${place.id}" aria-pressed="${place === mapState.place}">${esc(place.name)}</button>`).join("")}
    </div>
  </div>`;
}

main.addEventListener("click", event => {
  const button = event.target.closest("button[data-map-view], button[data-map-place]");
  if (!button) return;
  const map = button.closest(".heritage-map");
  if (!map) return;
  const previousView = mapState.view;
  const previousPlace = mapState.place;
  if (button.dataset.mapView) {
    mapState.view = button.dataset.mapView;
    if (mapState.view === "river" && !mapState.place.stop) mapState.place = mapPlaces[0];
    if (mapState.view === "north" && mapState.place.id === 33) mapState.place = mapPlaces[0];
    if (mapState.view === "country") mapState.place = mapPlaces.find(place => place.id === 33);
  } else {
    mapState.place = mapPlaces.find(place => place.id === Number(button.dataset.mapPlace));
    if (mapState.place.id === 33) mapState.view = "country";
    else if (mapState.view === "country" || (mapState.view === "river" && !mapState.place.stop)) mapState.view = "north";
  }
  if (mapState.view !== previousView) {
    map.querySelector(".map-plot").innerHTML = mapPlot();
    map.querySelector("[data-map-route-key]").hidden = mapState.view !== "river";
    drawHeritageMap(map.querySelector(".map-canvas"), mapState.view);
  }
  if (mapState.place !== previousPlace) map.querySelector(".map-place-card").innerHTML = mapPlaceCard(mapState.place);
  map.querySelectorAll("[aria-pressed][data-map-view]").forEach(item => item.setAttribute("aria-pressed", String(item.dataset.mapView === mapState.view)));
  map.querySelectorAll("[aria-pressed][data-map-place]").forEach(item => item.setAttribute("aria-pressed", String(Number(item.dataset.mapPlace) === mapState.place.id)));
  if(!map.classList.contains("map-home"))history.replaceState(null,"",mapPath(mapState.place.id));
  else map.querySelector(".heritage-map-header h2 a").href=mapPath(mapState.place.id);
  if(button.closest(".map-place-index") && matchMedia("(max-width:760px)").matches) map.querySelector(".map-place-card").scrollIntoView({block:"center"});
  if (!button.isConnected) {
    const replacement = map.querySelector(`.map-point[data-map-place="${mapState.place.id}"]`) || map.querySelector(`.map-views [data-map-view="${mapState.view}"]`);
    replacement?.focus({ preventScroll: true });
  }
});

window.renderHeritageMap = heritageMap;
