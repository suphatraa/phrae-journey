
// ========================================
// PHRAE JOURNEY
// ข้อมูลสถานที่ท่องเที่ยวจังหวัดแพร่
// ========================================

const places = [
  {
    id: 1,
    name: "วัดพระธาตุช่อแฮ",
    type: "เที่ยว",
    category: "วัดและวัฒนธรรม",
    description: "พระอารามหลวงคู่บ้านคู่เมืองแพร่ โดดเด่นด้วยองค์พระธาตุสีทองอร่าม เป็นสถานที่สำคัญที่นักท่องเที่ยวนิยมเดินทางมาสักการะ",
    address: "ตำบลช่อแฮ อำเภอเมืองแพร่ จังหวัดแพร่",
    hours: "ตรวจสอบเวลาเข้าชมก่อนเดินทาง",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Wat_Phra_That_Cho_Hae.jpg"
  },
  {
    id: 2,
    name: "วนอุทยานแพะเมืองผี",
    type: "เที่ยว",
    category: "ธรรมชาติ",
    description: "แหล่งท่องเที่ยวทางธรรมชาติที่มีเสาดินและหน้าผารูปร่างแปลกตา เกิดจากกระบวนการกัดเซาะของธรรมชาติ",
    address: "ตำบลน้ำชำ อำเภอเมืองแพร่ จังหวัดแพร่",
    hours: "ตรวจสอบเวลาเข้าชมกับหน่วยงานก่อนเดินทาง",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Phae_Mueang_Phi_Forest_Park1.jpg"
  },
  {
    id: 3,
    name: "คุ้มวงศ์บุรี",
    type: "เที่ยว",
    category: "ประวัติศาสตร์",
    description: "บ้านไม้สักสีชมพูอันโดดเด่น มีสถาปัตยกรรมเรือนขนมปังขิงผสมผสานศิลปะตะวันตก สะท้อนความงดงามของสถาปัตยกรรมเมืองแพร่",
    address: "ตำบลในเวียง อำเภอเมืองแพร่ จังหวัดแพร่",
    hours: "ตรวจสอบเวลาเข้าชมกับสถานที่",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Vongburi_House1.jpg"
  },
  {
    id: 4,
    name: "คุ้มเจ้าหลวงเมืองแพร่",
    type: "เที่ยว",
    category: "ประวัติศาสตร์",
    description: "อาคารเก่าแก่ที่มีความสำคัญทางประวัติศาสตร์ของจังหวัดแพร่ โดดเด่นด้วยสถาปัตยกรรมแบบไทยผสมยุโรป",
    address: "ตำบลในเวียง อำเภอเมืองแพร่ จังหวัดแพร่",
    hours: "ตรวจสอบเวลาเข้าชมก่อนเดินทาง",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Khum_Chao_Luang_Muang_Phrae1.jpg"
  },
  {
    id: 5,
    name: "วัดจอมสวรรค์",
    type: "เที่ยว",
    category: "วัดและวัฒนธรรม",
    description: "วัดเก่าแก่ที่มีสถาปัตยกรรมศิลปะแบบพม่าและไทใหญ่ โดดเด่นด้วยงานไม้และรายละเอียดทางศิลปกรรม",
    address: "ตำบลในเวียง อำเภอเมืองแพร่ จังหวัดแพร่",
    hours: "ตรวจสอบเวลาเข้าชมก่อนเดินทาง",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Kor11.jpg"
  },
  {
    id: 6,
    name: "ฮอม Hom 2493",
    type: "กิน",
    category: "ร้านอาหารพื้นเมือง",
    description: "ร้านอาหารพื้นเมืองจังหวัดแพร่ ตั้งอยู่ในบ้านไม้เก่าที่มีบรรยากาศอบอุ่น มีเมนูอาหารเหนือและอาหารท้องถิ่น เช่น ขนมเส้นน้ำหมู ผัดหมี่ฮอม และไก่ทอดมะแขว่น",
    address: "102 ถนนรอบเมือง ตำบลในเวียง อำเภอเมืองแพร่ จังหวัดแพร่",
    hours: "09:00–15:30 น. (ควรตรวจสอบวันหยุดกับร้าน)",
    image: "https://files.thailandtourismdirectory.go.th/assets/upload/2023/11/22/64fcce2d-ac12-4ea0-9089-638dc0929d9a.jpg"
  },
  {
    id: 8,
    name: "หอมคาเฟ่ แพร่",
    type: "กิน",
    category: "คาเฟ่",
    description: "คาเฟ่บรรยากาศสบาย ๆ ในจังหวัดแพร่ มีมุมพักผ่อนและวิวธรรมชาติ เหมาะสำหรับแวะดื่มกาแฟ รับประทานขนม และถ่ายภาพ",
    address: "105 หมู่ 3 บ้านเวียงใต้ อำเภอร้องกวาง จังหวัดแพร่",
    hours: "08:00–17:00 น.",
    image: "https://ak-d.tripcdn.com/images/1mi1y224x8xffmoil38D7_W_640_0_R5_Q80.jpg?proc=source%2Ftrip"
  },
  {
    id: 9,
    name: "Hug Inn Phrae Hotel",
    type: "พัก",
    category: "โรงแรม",
    description: "โรงแรมบูติกใจกลางเมืองแพร่ ตกแต่งสไตล์ลอฟต์ผสมผสานความทันสมัย มีห้องพักบรรยากาศอบอุ่น เหมาะสำหรับนักท่องเที่ยวที่ต้องการพักผ่อนและเที่ยวชมเมืองเก่า",
    address: "6/1 ถนนเทศบาล 2 ตำบลในเวียง อำเภอเมืองแพร่ จังหวัดแพร่",
    hours: "ติดต่อโรงแรมเพื่อสอบถามเวลาเช็กอินและเช็กเอาต์",
    image: "https://asset.readme.me/files/51201/66a063079a9d963e87c2ad7d.jpg"
  }
];

// ========================================
// สร้างการ์ดสถานที่
// ========================================

function createCard(place) {
  return `
    <article class="place-card">
      <img
        src="${place.image}"
        alt="${place.name}"
        loading="lazy"
      >

      <div class="card-info">
        <span class="tag">${place.category}</span>
        <h3>${place.name}</h3>
        <p>${place.description}</p>

        <a href="detail.html?id=${place.id}">
          ดูรายละเอียด →
        </a>
      </div>
    </article>
  `;
}

// ========================================
// ระบบค้นหาและกรองสถานที่
// ========================================

const placeList = document.getElementById("placeList");

if (placeList) {
  let selectedType = "ทั้งหมด";

  const searchInput = document.getElementById("searchInput");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const noResults = document.getElementById("noResults");

  function showPlaces() {
    const keyword = searchInput
      ? searchInput.value.trim().toLowerCase()
      : "";

    const filtered = places.filter(place => {
      const matchType =
        selectedType === "ทั้งหมด" ||
        place.type === selectedType;

      const matchKeyword =
        place.name.toLowerCase().includes(keyword) ||
        place.category.toLowerCase().includes(keyword) ||
        place.description.toLowerCase().includes(keyword);

      return matchType && matchKeyword;
    });

    placeList.innerHTML = filtered.map(createCard).join("");

    if (noResults) {
      noResults.style.display =
        filtered.length === 0 ? "block" : "none";
    }
  }

  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      selectedType = button.dataset.type;

      filterButtons.forEach(btn => {
        btn.classList.remove("active");
      });

      button.classList.add("active");
      showPlaces();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", showPlaces);
  }

  const params = new URLSearchParams(window.location.search);
  const initialType = params.get("type");

  if (["เที่ยว", "กิน", "พัก"].includes(initialType)) {
    selectedType = initialType;

    filterButtons.forEach(button => {
      button.classList.toggle(
        "active",
        button.dataset.type === selectedType
      );
    });
  }

  showPlaces();
}

// ========================================
// แสดงรายละเอียดสถานที่
// ========================================

const detailContainer = document.getElementById("placeDetail");

if (detailContainer) {
  const params = new URLSearchParams(window.location.search);
  const id = Number(params.get("id"));

  const place = places.find(item => item.id === id);

  if (place) {
    detailContainer.innerHTML = `
      <img
        src="${place.image}"
        alt="${place.name}"
      >

      <span class="tag">${place.category}</span>

      <h1>${place.name}</h1>

      <p class="detail-description">
        ${place.description}
      </p>

      <div class="detail-info">
        <h3>ข้อมูลสถานที่</h3>

        <p>
          📍 <strong>ที่ตั้ง:</strong>
          ${place.address}
        </p>

        <p>
          🕒 <strong>เวลาให้บริการ:</strong>
          ${place.hours}
        </p>

        <p>
          🏷️ <strong>หมวดหมู่:</strong>
          ${place.category}
        </p>
      </div>

      <br>

      <a href="explore.html" class="main-button">
        กลับไปสถานที่ทั้งหมด
      </a>
    `;
  } else {
    detailContainer.innerHTML = `
      <h2>ไม่พบข้อมูลสถานที่</h2>
      <p>กรุณากลับไปเลือกสถานที่ใหม่อีกครั้ง</p>

      <br>

      <a href="explore.html" class="main-button">
        กลับไปหน้ารวมสถานที่
      </a>
    `;
  }
}
