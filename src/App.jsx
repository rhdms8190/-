import React, { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import {
  MapPin, Clock3, Car, Check, ChevronDown, Copy, Plane, ShoppingBag, Utensils,
  Coffee, Footprints, Hotel, Sun, Moon, CalendarDays, Luggage, Info,
  CheckCircle2, Camera, Sparkles
} from "lucide-react";

/* ───────── 일정 데이터 ─────────
   id: 체크 상태 저장용 고유키 (바꾸지 말 것)
   icon: icons 객체의 키
   late*: 3일 차 '레이트 체크아웃' 토글이 켜졌을 때 대체되는 값 */
const days = [
  {
    id: 1, label: "DAY 01", date: "12.17 THU",
    title: "칭다오 도착 & 팔대관 · 54광장", zh: "抵达青岛 · 八大关 · 五四广场",
    subtitle: "도착 첫날은 쇼핑과 산책, 그리고 야경까지",
    items: [
      { id: "d1-depart", time: "08:30", ko: "인천 출발", zh: "仁川出发", note: "비행기 탑승", icon: "plane" },
      { id: "d1-arrive", time: "09:20", ko: "칭다오 도착", zh: "抵达青岛", note: "입국심사 · 수하물 찾기", icon: "plane" },
      { id: "d1-bag", time: "10:30", ko: "호텔에 짐 맡기기", zh: "酒店寄存行李", note: "샹그릴라 칭다오 · 青岛香格里拉大酒店", icon: "hotel" },
      { id: "d1-lunch", time: "11:30", ko: "와이포지아 점심", zh: "外婆家", note: "믹스몰 5층 L515", icon: "food" },
      { id: "d1-shop", time: "12:30", ko: "믹스몰 쇼핑", zh: "青岛万象城购物", note: "쇼핑과 간식 구경", icon: "shop" },
      { id: "d1-checkin", time: "14:00", ko: "호텔 체크인 & 휴식", zh: "酒店入住 · 休息", note: "체크인 후 잠깐 쉬어가기", icon: "hotel" },
      { id: "d1-badaguan", time: "14:40", ko: "팔대관 산책", zh: "八大关", note: "날씨가 춥거나 늦어지면 짧게 둘러보기", icon: "walk" },
      { id: "d1-54", time: "16:30", ko: "54광장 이동", zh: "五四广场", note: "야경 및 레이저쇼 감상 · 겨울철 공연 시간은 현장에서 꼭 확인하기", icon: "walk" },
      { id: "d1-dinner", time: "18:00", ko: "루위 저녁 식사", zh: "", note: "믹스몰 5층 L-511", icon: "food" },
      { id: "d1-ear", time: "19:30", ko: "믹스몰 채이장에서 귀청소", zh: "万象城采耳", note: "귀청소는 믹스몰 채이장(采耳)에서", icon: "moon" }
    ],
    route: [
      { ko: "호텔", zh: "酒店", sub: "짐 맡기기" },
      { ko: "와이포지아", zh: "外婆家", sub: "믹스몰 5F L515" },
      { ko: "믹스몰 쇼핑", zh: "万象城" },
      { ko: "호텔", zh: "酒店", sub: "체크인 · 휴식" },
      { ko: "팔대관", zh: "八大关" },
      { ko: "54광장", zh: "五四广场", sub: "야경 · 레이저쇼" },
      { ko: "루위", zh: "", sub: "믹스몰 5F L-511" },
      { ko: "채이장", zh: "采耳", sub: "믹스몰 · 귀청소" }
    ]
  },
  {
    id: 2, label: "DAY 02", date: "12.18 FRI",
    title: "구시가지 & 치파오 스냅", zh: "老城 · 旗袍摄影 · 台东夜市",
    subtitle: "전망대부터 치파오 촬영, 저녁은 타이동 야시장!",
    items: [
      { id: "d2-breakfast", time: "08:00", ko: "호텔 조식", zh: "酒店早餐", note: "천천히 아침 먹기", icon: "food" },
      { id: "d2-xys", time: "09:30", ko: "소어산 전망대", zh: "小鱼山公园", note: "택시 목적지: 小鱼山公园北门 · 북문 입구 근처에서 하차 · 전망대만 관람", icon: "walk" },
      { id: "d2-univ", time: "10:20", ko: "대학로 잠깐 구경", zh: "大学路", note: "가볍게 거리 분위기만 보기", icon: "walk" },
      { id: "d2-taxi1", time: "10:50", ko: "택시로 성 미카엘 성당 이동", zh: "打车去圣弥厄尔大教堂", note: "성 미카엘 성당 주소를 기사님께 보여드리기", icon: "car" },
      { id: "d2-church", time: "11:00", ko: "성 미카엘 성당 구경", zh: "圣弥厄尔大教堂", note: "외관과 내부 구경", icon: "walk" },
      { id: "d2-lunch", time: "12:00", ko: "마이다얼 점심", zh: "美达尔", note: "중산로 125호 · 웨이팅이 길어질 수 있어 식사 시간은 유동적으로 조정", icon: "food", flex: true },
      { id: "d2-zs", time: "13:20", ko: "중산로 주변 구경", zh: "中山路", note: "상점과 거리 구경", icon: "walk" },
      { id: "d2-photo", time: "14:30", ko: "치파오 스냅 촬영", zh: "岚曦照相馆 (大鲍岛店)", note: "14:30 도착 · 촬영 예약 목표 15:00 · 엄마와 함께 촬영 · 상품 199위안(약 4만 원) · 의상 대여, 메이크업, 보정 사진 포함 여부는 예약 전 확인", icon: "camera", highlight: true },
      { id: "d2-zhanqiao", time: "16:15", ko: "잔교 잠깐 구경", zh: "栈桥", note: "입구 주변과 바다 풍경 위주로 짧게", icon: "walk" },
      { id: "d2-back", time: "17:00", ko: "택시로 호텔 복귀 & 휴식", zh: "打车回酒店", note: "택시로 돌아와 쉬기", icon: "hotel" },
      { id: "d2-night", time: "18:30", ko: "타이동 야시장에서 저녁", zh: "台东夜市", note: "꼬치 · 오징어 · 간식 · 봉지맥주 찾아보기", icon: "food" },
      { id: "d2-massage", time: "20:15", ko: "발 마사지", zh: "足底按摩", note: "Qingdao Wushi Kungfu (No. 12) · 컨디션에 따라 생략 가능", icon: "moon" }
    ],
    route: [
      { ko: "호텔", zh: "酒店", sub: "조식" },
      { ko: "소어산 전망대", zh: "小鱼山公园", sub: "북문 하차 · 전망대만" },
      { ko: "대학로", zh: "大学路", sub: "잠깐 구경" },
      { ko: "성 미카엘 성당", zh: "圣弥厄尔大教堂", sub: "택시 이동" },
      { ko: "마이다얼", zh: "美达尔", sub: "점심 · 시간 유동" },
      { ko: "중산로", zh: "中山路" },
      { ko: "치파오 스냅", zh: "岚曦照相馆 (大鲍岛店)", sub: "14:30 도착 · 15:00 촬영", star: true },
      { ko: "잔교", zh: "栈桥", sub: "잠깐 구경" },
      { ko: "호텔", zh: "酒店", sub: "택시 복귀 · 휴식" },
      { ko: "타이동 야시장", zh: "台东夜市", sub: "저녁" },
      { ko: "발 마사지", zh: "足底按摩", sub: "Qingdao Wushi Kungfu (No. 12)" }
    ]
  },
  {
    id: 3, label: "DAY 03", date: "12.19 SAT",
    title: "여유로운 마지막 날 & 귀국", zh: "自由活动 · 返程",
    subtitle: "쇼핑은 고정하지 않고, 느긋하게 공항으로",
    items: [
      { id: "d3-breakfast", time: "08:00", ko: "호텔 조식", zh: "酒店早餐", note: "마지막 아침 식사", icon: "food" },
      { id: "d3-free", time: "09:30", ko: "자유시간", zh: "自由活动", note: "호텔 주변에서 여유롭게 · 별도 쇼핑 일정 없음 · 믹스몰 쇼핑은 시간이 남거나 필요할 때만 자유롭게", icon: "free" },
      { id: "d3-lunch", time: "11:30", ko: "점심 식사", zh: "午餐", note: "컨디션과 위치에 맞춰 가볍게", icon: "food" },
      {
        id: "d3-checkout", time: "12:00", ko: "호텔 체크아웃 & 짐 찾기", zh: "酒店退房 · 取行李",
        note: "기본 체크아웃 12시 · 승인되지 않으면 짐은 호텔에 보관했다가 공항 가기 전에 찾기",
        lateTime: "14:00", lateNote: "14시 레이트 체크아웃 승인됨 · 짐을 찾고 공항 이동 준비",
        icon: "hotel"
      },
      { id: "d3-airport", time: "14:30", ko: "공항 이동", zh: "前往机场", note: "교통 상황 확인 후 출발 · 青岛胶东国际机场", icon: "car" },
      { id: "d3-fly", time: "18:10", ko: "칭다오 출발", zh: "青岛出发", note: "귀국편 탑승", icon: "plane" },
      { id: "d3-arrive", time: "20:40", ko: "한국 도착", zh: "抵达韩国", note: "여행 끝!", icon: "plane" }
    ],
    route: [
      { ko: "호텔", zh: "酒店", sub: "조식" },
      { ko: "자유시간", zh: "自由活动", sub: "호텔 주변 · 믹스몰은 선택", soft: true },
      { ko: "점심", zh: "午餐" },
      { ko: "체크아웃", zh: "退房", sub: "12시 · 레이트 14시 요청 예정" },
      { ko: "공항", zh: "胶东国际机场", sub: "칭다오 출발 18:10" }
    ]
  }
];

const icons = {
  plane: Plane, hotel: Hotel, food: Utensils, shop: ShoppingBag, walk: Footprints,
  coffee: Coffee, moon: Moon, car: Car, camera: Camera, free: Sparkles
};

const taxiPhrases = [
  ["호텔 · 酒店", "请送我们到青岛香格里拉大酒店，谢谢。"],
  ["팔대관 · 八大关", "请送我们到八大关景区，谢谢。"],
  ["54광장 · 五四广场", "请送我们到五四广场，谢谢。"],
  ["소어산 북문 · 小鱼山公园北门", "师傅，请送我们到小鱼山公园北门，在入口附近停车就行，谢谢！"],
  ["대학로 · 大学路", "请送我们到大学路，谢谢。"],
  ["성 미카엘 성당 · 圣弥厄尔大教堂", "请送我们到青岛圣弥厄尔大教堂，浙江路15号，谢谢。"],
  ["치파오 사진관 · 岚曦照相馆", "请送我们到岚曦照相馆（大鲍岛店），谢谢。"],
  ["잔교 · 栈桥", "请送我们到栈桥，谢谢。"],
  ["타이동 야시장 · 台东夜市", "请送我们到青岛台东三路步行街，谢谢。"],
  ["칭다오 공항 · 胶东国际机场", "请送我们到青岛胶东国际机场，谢谢。"]
];


/* 여행 회화: who "me" = 내가 하는 말(복사 가능), "staff" = 직원이 물어볼 말(알아듣기용) */
const talkGroups = [
  { id: "basic", title: "기본", rows: [
    ["me", "안녕하세요", "你好", "니하오"],
    ["me", "감사합니다", "谢谢", "씨에씨에"],
    ["me", "네 / 맞아요", "对 / 是的", "뚜이 / 스더"],
    ["me", "아니요 / 싫어요", "不是 / 不要", "뿌스 / 부야오"],
    ["me", "좋아요", "好的", "하오더"],
    ["me", "괜찮아요 / 됐어요", "没关系 / 不用了", "메이꽌시 / 부용러"],
    ["me", "죄송합니다 · 실례합니다", "不好意思", "뿌하오이스"],
    ["me", "잠시만요", "请稍等", "칭 샤오덩"],
    ["me", "이해 못 해요", "我听不懂", "워 팅부둥"],
    ["me", "천천히 말해 주세요", "请说慢一点", "칭 숴 만 이디엔"],
    ["me", "화장실 어디예요?", "厕所在哪里？", "처쒀 짜이 나리"]
  ]},
  { id: "food", title: "식당", rows: [
    ["staff", "몇 분이세요?", "几位？", "지웨이"],
    ["me", "두 명이요", "两位", "량웨이"],
    ["staff", "예약하셨어요?", "有预订吗？", "여우 위딩 마"],
    ["me", "예약했어요", "我预订了", "워 위딩러"],
    ["me", "예약 안 했어요", "没有预订", "메이여우 위딩"],
    ["staff", "드시고 가세요, 포장이세요?", "在这吃还是打包？", "짜이저 츠 하이스 다바오"],
    ["me", "먹고 갈게요 / 포장이요", "在这吃 / 打包", "짜이저 츠 / 다바오"],
    ["staff", "맵게 할까요?", "要辣吗？", "야오 라 마"],
    ["me", "안 맵게 / 살짝 맵게", "不要辣 / 微辣", "부야오 라 / 웨이라"],
    ["staff", "더 필요하세요?", "还要别的吗？", "하이 야오 비에더 마"],
    ["me", "충분해요, 감사합니다", "够了，谢谢", "꺼우러 씨에씨에"],
    ["me", "이거 주세요", "我要这个", "워 야오 쩌거"],
    ["me", "시원한 물 주세요", "请给我冰水", "칭 게이워 삥수이"],
    ["me", "물 한 잔 주세요", "请给我一杯水", "칭 게이워 이뻬이 수이"],
    ["me", "대기 얼마나 걸려요?", "要等多久？", "야오 덩 뚜오지우"],
    ["me", "계산해 주세요", "买单", "마이딴"]
  ]},
  { id: "pay", title: "쇼핑 · 결제", rows: [
    ["staff", "어떻게 결제하세요?", "怎么付款？", "쩐머 푸콴"],
    ["me", "위챗페이로 낼게요", "我用微信支付", "워 용 웨이신 즈푸"],
    ["me", "알리페이로 낼게요", "我用支付宝", "워 용 즈푸바오"],
    ["me", "얼마예요?", "多少钱？", "뚜오샤오 치엔"],
    ["me", "좀 깎아 주세요", "能便宜一点吗？", "넝 피엔이 이디엔 마"],
    ["me", "봉투 필요 없어요", "不用袋子", "부용 따이즈"],
    ["me", "영수증 주세요", "请给我发票", "칭 게이워 파퍄오"]
  ]},
  { id: "taxi", title: "택시 · 호텔", rows: [
    ["staff", "어디 가세요?", "去哪里？", "취 나리"],
    ["me", "미터기 켜 주세요", "请打表", "칭 다뱌오"],
    ["me", "여기서 세워 주세요", "请在这里停", "칭 짜이 쩌리 팅"],
    ["me", "짐 맡길 수 있나요?", "可以寄存行李吗？", "커이 지춘 싱리 마"],
    ["me", "2시까지 레이트 체크아웃 가능한가요?", "可以延迟到两点退房吗？", "커이 옌츠 따오 량디엔 퉤이팡 마"],
    ["staff", "여권 보여 주세요", "请出示护照", "칭 추스 후자오"]
  ]},
  { id: "spa", title: "마사지 · 사진관", rows: [
    ["me", "좀 약하게 해 주세요", "轻一点", "칭 이디엔"],
    ["me", "좀 세게 해 주세요", "重一点", "쭝 이디엔"],
    ["me", "아파요", "疼", "텅"],
    ["me", "의상 대여, 메이크업, 보정이 포함인가요?", "包含服装、化妆和修图吗？", "바오한 푸좡 화좡 허 슈투 마"],
    ["me", "엄마와 두 명이 같이 찍어요", "我们两个人一起拍", "워먼 량거런 이치 파이"],
    ["me", "사진 찍어 주실 수 있나요?", "能帮我们拍张照吗？", "넝 방 워먼 파이 장 자오 마"]
  ]},
  { id: "help", title: "급할 때", rows: [
    ["me", "도와주세요", "请帮帮我", "칭 방방 워"],
    ["me", "몸이 안 좋아요", "我不舒服", "워 뿌슈푸"],
    ["me", "병원이 어디예요?", "医院在哪里？", "이위안 짜이 나리"]
  ]}
];

const packing = [
  "여권 · 항공권", "중국 결제 수단 (알리페이 등)", "로밍 / eSIM", "보조배터리",
  "상비약", "편한 신발 · 따뜻한 외투", "호텔 예약 내역", "귀국 전 쇼핑용 여유 가방"
];

const allItemIds = days.flatMap(d => d.items.map(i => i.id));
const packIds = packing.map((_, i) => `pack-${i}`);
const trackedIds = [...allItemIds, ...packIds];


/* 지도 핀 좌표 [위도, 경도] — route 배열과 같은 순서. null이면 지도에서 제외.
   ※ 대략적인 위치입니다. 실제 이동 전 고덕/바이두/구글 지도로 한 번 더 확인하세요. */
const coords = {
  1: [[36.0640,120.3855],[36.0632,120.3893],[36.0628,120.3898],[36.0642,120.3858],[36.0540,120.3500],[36.0620,120.3815],[36.0630,120.3902],[36.0626,120.3894]],
  2: [[36.0640,120.3855],[36.0589,120.3376],[36.0630,120.3330],[36.0663,120.3216],[36.0680,120.3195],[36.0670,120.3190],[36.0715,120.3235],[36.0612,120.3175],[36.0642,120.3858],[36.0820,120.3400],null],
  3: [[36.0640,120.3855],[36.0642,120.3858],null,[36.0644,120.3852],[36.3620,120.0880]]
};

function RouteMap({ dayId, route }) {
  const el = useRef(null);
  useEffect(() => {
    if (!el.current) return;
    const pts = route.map((s, i) => ({ s, i, ll: coords[dayId][i] })).filter(p => p.ll);
    const map = L.map(el.current, { scrollWheelZoom: false, zoomControl: true });
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 18, attribution: "© OpenStreetMap"
    }).addTo(map);
    L.polyline(pts.map(p => p.ll), { color: "#b8785b", weight: 3, dashArray: "6 6" }).addTo(map);
    pts.forEach(p => {
      L.marker(p.ll, {
        icon: L.divIcon({ className: "", html: `<div class="map-pin">${p.i + 1}</div>`, iconSize: [26, 26], iconAnchor: [13, 13] })
      }).addTo(map).bindTooltip(`${p.i + 1}. ${p.s.ko}`);
    });
    map.fitBounds(pts.map(p => p.ll), { padding: [28, 28] });
    return () => map.remove();
  }, [dayId, route]);
  return <div className="map-card">
    <div className="route-head"><div><div className="section-kicker">ROUTE MAP</div><strong>지도로 보는 이동 루트</strong></div><span className="route-badge">핀 위치는 대략적</span></div>
    <div ref={el} className="route-map" />
    <p className="route-foot">번호는 방문 순서야. 핀 위치는 대략적이라, 이동 전에 현지 지도 앱으로 한 번 더 확인해줘.</p>
  </div>;
}

function App() {
  const [active, setActive] = useState(1);
  const [late, setLate] = useState(() => {
    try { return localStorage.getItem("lateCheckout") === "true"; } catch { return false; }
  });
  const [checked, setChecked] = useState(() => {
    try { return JSON.parse(localStorage.getItem("qingdaoChecks2") || "{}"); } catch { return {}; }
  });
  const [copied, setCopied] = useState("");
  const [showAll, setShowAll] = useState(false);
  const [talkId, setTalkId] = useState("basic");

  useEffect(() => { try { localStorage.setItem("qingdaoChecks2", JSON.stringify(checked)); } catch {} }, [checked]);
  useEffect(() => { try { localStorage.setItem("lateCheckout", String(late)); } catch {} }, [late]);

  const day = days.find(d => d.id === active);
  const total = trackedIds.length;
  const done = trackedIds.filter(id => checked[id]).length;
  const progress = Math.round((done / total) * 100);

  const toggle = id => setChecked(old => ({ ...old, [id]: !old[id] }));

  const copyText = async (label, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(label);
      setTimeout(() => setCopied(""), 1800);
    } catch {
      window.prompt("아래 문장을 복사해 주세요.", value);
    }
  };

  return <div className="app-shell">
    <header className="hero">
      <div className="topline"><span>TRAVEL JOURNAL</span><span>QINGDAO · CHINA</span></div>
      <div className="hero-copy">
        <div className="eyebrow">DECEMBER 17 — 19, 2026</div>
        <h1>엄마~~<br/><em>칭다오 가자~! ♥</em></h1>
        <p>엄마 고은의 둘만의 2박 3일 첫 여행 야호~</p>
      </div>
      <div className="hero-stamp"><span>2</span><small>TRAVELERS</small></div>
      <div className="hero-bottom"><span><CalendarDays size={14}/> 2박 3일</span><span><MapPin size={14}/> QINGDAO, CN</span></div>
    </header>

    <main>
      <section className="overview">
        <div className="section-kicker">YOUR LITTLE GETAWAY</div>
        <div className="overview-grid">
          <div><span className="muted">숙소</span><strong>샹그릴라 칭다오</strong></div>
          <div><span className="muted">인원</span><strong>성인 2명</strong></div>
          <div><span className="muted">출국</span><strong>12.17 · 08:30</strong></div>
          <div><span className="muted">귀국</span><strong>12.19 · 18:10</strong></div>
        </div>
      </section>

      <section className="progress-card">
        <div className="progress-head"><div><span className="section-kicker">TRIP CHECKLIST</span><strong>여행 준비 체크</strong></div><b>{done}/{total}</b></div>
        <div className="progress-track"><span style={{ width: `${progress}%` }} /></div>
        <small>{progress === 100 ? "준비 완료! 즐거운 여행만 남았어 ✨" : `체크리스트 ${progress}% 완료`}</small>
      </section>

      <section className="day-section">
        <div className="section-heading"><div><div className="section-kicker">THE ITINERARY</div><h2>우리의 여행 일정</h2></div><span className="soft-pill">천천히, 여유롭게</span></div>
        <div className="day-tabs">
          {days.map(d => <button key={d.id} className={active === d.id ? "day-tab active" : "day-tab"} onClick={() => setActive(d.id)}><b>{d.label}</b><span>{d.date}</span></button>)}
        </div>
        <div className="day-intro"><div><span className="day-number">0{day.id}</span><div><h3>{day.title}</h3><p className="day-zh">{day.zh}</p><p>{day.subtitle}</p></div></div></div>

        <RouteMap dayId={day.id} route={day.route} />

        <div className="timeline">
          {day.items.map(item => {
            const isLate = item.lateTime && late;
            const time = isLate ? item.lateTime : item.time;
            const note = isLate ? item.lateNote : item.note;
            const Icon = icons[item.icon] || Clock3;
            const isChecked = !!checked[item.id];
            return <div className={`timeline-item ${isChecked ? "is-done" : ""} ${item.highlight ? "is-highlight" : ""}`} key={item.id}>
              <div className="time">{time}</div>
              <button className="check-dot" aria-label="일정 완료 체크" onClick={() => toggle(item.id)}>{isChecked ? <Check size={14}/> : <span/>}</button>
              <div className="timeline-content">
                <div className="timeline-title"><Icon size={15}/><strong>{item.ko}</strong>{item.zh && <span className="zh">{item.zh}</span>}{item.flex && <span className="flex-tag">시간 유동</span>}</div>
                <p>{note}</p>
              </div>
            </div>;
          })}
        </div>

        {active === 3 && <div className="late-card">
          <div className="late-text"><strong>레이트 체크아웃 · 延迟退房</strong><p>호텔에서 14:00 체크아웃을 승인한 경우에만 켜줘.</p></div>
          <button className={`switch ${late ? "on" : ""}`} onClick={() => setLate(v => !v)} aria-label="레이트 체크아웃 전환"><span/></button>
          <div className="late-note"><Info size={14}/> 미승인이라면 정오 체크아웃 후 짐을 호텔에 맡겨두는 일정으로 두면 돼.</div>
        </div>}
      </section>

      <section className="hotel-card">
        <div className="hotel-icon"><Hotel size={20}/></div>
        <div className="hotel-info"><span className="section-kicker">OUR HOME IN QINGDAO</span><h3>샹그릴라 칭다오 <span className="zh">青岛香格里拉大酒店</span></h3><p>山东省青岛市市南区香港中路9号<br/>No. 9 Xianggang Middle Road, Shinan District</p><div className="hotel-meta"><span><Clock3 size={13}/> 체크인 14:00</span><span><Luggage size={13}/> 체크아웃 12:00</span></div></div>
      </section>

      <section className="phrases">
        <div className="section-heading"><div><div className="section-kicker">TAXI PHRASEBOOK</div><h2>택시에서 보여주기</h2></div><span className="phrase-mark">你好!</span></div>
        <p className="section-desc">목적지를 기사님께 보여드리거나 문장을 복사해서 사용해.</p>
        <div className="phrase-list">
          {taxiPhrases.map(([label, phrase]) => <div className="phrase-row" key={label}><div><strong>{label}</strong><p>{phrase}</p></div><button onClick={() => copyText(label, phrase)}>{copied === label ? <CheckCircle2 size={17}/> : <Copy size={17}/>}<span>{copied === label ? "복사됨" : "복사"}</span></button></div>)}
        </div>
      </section>

      <section className="talk">
        <div className="section-heading"><div><div className="section-kicker">TRAVEL TALK</div><h2>여행 회화</h2></div><span className="phrase-mark">好的!</span></div>
        <p className="section-desc">내가 하는 말은 복사하거나 보여주고, 직원 말은 알아듣는 용도로 봐.</p>
        <div className="talk-chips">
          {talkGroups.map(g => <button key={g.id} className={talkId === g.id ? "talk-chip active" : "talk-chip"} onClick={() => setTalkId(g.id)}>{g.title}</button>)}
        </div>
        <div className="phrase-list">
          {talkGroups.find(g => g.id === talkId).rows.map(([who, ko, zh, py]) => {
            const label = `talk-${ko}`;
            return <div className={`phrase-row ${who === "staff" ? "staff" : ""}`} key={label}>
              <div>
                {who === "staff" && <span className="who-tag">직원이 물어봐요</span>}
                <strong>{zh}</strong>
                <p>{py} · {ko}</p>
              </div>
              {who === "me" && <button onClick={() => copyText(label, zh)}>{copied === label ? <CheckCircle2 size={17}/> : <Copy size={17}/>}<span>{copied === label ? "복사됨" : "복사"}</span></button>}
            </div>;
          })}
        </div>
      </section>

      <section className="packing">
        <button className="packing-toggle" onClick={() => setShowAll(v => !v)}><div><div className="section-kicker">DON'T FORGET</div><h2>여행 준비물 체크</h2></div><ChevronDown className={showAll ? "rotated" : ""}/></button>
        {showAll && <div className="packing-list">
          {packing.map((label, i) => {
            const key = `pack-${i}`;
            return <label key={key} className="pack-item"><input type="checkbox" checked={!!checked[key]} onChange={() => toggle(key)}/><span>{label}</span></label>;
          })}
        </div>}
      </section>

      <section className="notes">
        <div className="note-icon"><Sun size={17}/></div>
        <div><strong>엄마와 함께라서, 무리하지 않기</strong><p>12월 칭다오는 바닷바람이 차가울 수 있어. 걷는 일정은 컨디션과 날씨에 따라 줄이고, 택시와 호텔 휴식 시간을 넉넉히 활용하자.</p></div>
      </section>
      <footer><span>QINGDAO JOURNEY</span><p>Made for a lovely trip with Mom ♡</p></footer>
    </main>
  </div>;
}

export default App;
