// 1. 청주 중심 좌푯값으로 지도 초기화
const map = L.map('map').setView([36.6372, 127.4897], 13);

// OpenStreetMap 타일 레이어 추가
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
  attribution: '© OpenStreetMap contributors'
}).addTo(map);

// 2. 청주시 소재 맛집 데이터 목록
const places = [
  {
    name: "봉용불고기",
    category: "고기요리",
    emoji: "🥩",
    intro: "파절이와 함께 볶아먹는 청주식 파불고기의 대명사!",
    lat: 36.6492,
    lng: 127.4912,
    url: "https://naver.me/xhPLGVVV"
  },
  {
    name: "APM 떡볶이",
    category: "분식",
    emoji: "🍡",
    intro: "생활의 달인 출신, 성안길을 대표하는 추억의 고추장 떡볶이.",
    lat: 36.6348,
    lng: 127.4872,
    url: "https://naver.me/xhPLGVVV"
  },
  {
    name: "중앙모밀",
    category: "일식/면류",
    emoji: "🍜",
    intro: "진한 쯔유 국물에 적셔 먹는 전통 메밀국수 노포 맛집.",
    lat: 36.6331,
    lng: 127.4855,
    url: "https://naver.me/xhPLGVVV"
  },
  {
    name: "남주동해장국",
    category: "한식",
    emoji: "🍲",
    intro: "80년 전통, 깊고 진한 소고기 선지해장국 전문점.",
    lat: 36.6295,
    lng: 127.4879,
    url: "https://naver.me/xhPLGVVV"
  },
  {
    name: "코끼리만두",
    category: "분식",
    emoji: "🥟",
    intro: "화끈하게 매운 고추만두국이 매력적인 성안길 맛집.",
    lat: 36.6341,
    lng: 127.4880,
    url: "https://naver.me/xhPLGVVV"
  }
];

// 3. 커스텀 이모지 마커 생성 및 팝업 연결
places.forEach(place => {
  // 커스텀 HTML 이모지 아이콘 정의
  const customIcon = L.divIcon({
    className: 'custom-leaflet-marker',
    html: `<div class="emoji-marker">${place.emoji}</div>`,
    iconSize: [42, 42],
    iconAnchor: [21, 21],
    popupAnchor: [0, -20]
  });

  // 팝업 HTML 구조
  const popupContent = `
    <div class="popup-card">
      <span class="popup-badge">${place.category}</span>
      <h3 class="popup-title">${place.name}</h3>
      <p class="popup-desc">${place.intro}</p>
      <a href="${place.url}" target="_blank" rel="noopener noreferrer" class="popup-link">
        💚 네이버 지도에서 보기 ↗
      </a>
    </div>
  `;

  // 지도에 마커 추가
  L.marker([place.lat, place.lng], { icon: customIcon })
    .addTo(map)
    .bindPopup(popupContent);
});