
const result = document.getElementById("result");

const program = {
  "2AS": {
    title: "Seconda classe secondaria",
    arabic: "السنة الثانية ثانوي",
    units: [
      {
        title: "In classe",
        arabic: "داخل القسم",
        words: [
          ["La scuola", "المدرسة"],
          ["Il libro", "الكتاب"],
          ["La penna", "القلم"],
          ["Il quaderno", "الكراس"],
          ["L'insegnante", "الأستاذ"]
        ]
      },
      {
        title: "L'Italia",
        arabic: "إيطاليا",
        words: [
          ["La capitale", "العاصمة"],
          ["Roma", "روما"],
          ["La lingua", "اللغة"],
          ["La città", "المدينة"]
        ]
      },
      {
        title: "Il tempo libero",
        arabic: "وقت الفراغ",
        words: [
          ["Leggere", "يقرأ"],
          ["Giocare", "يلعب"],
          ["La musica", "الموسيقى"],
          ["Lo sport", "الرياضة"]
        ]
      }
    ]
  },

  "3AS": {
    title: "Terza classe secondaria",
    arabic: "السنة الثالثة ثانوي",
    units: [
      {
        title: "La famiglia",
        arabic: "العائلة",
        words: [
          ["La madre", "الأم"],
          ["Il padre", "الأب"],
          ["Il fratello", "الأخ"],
          ["La sorella", "الأخت"]
        ]
      },
      {
        title: "L'ambiente",
        arabic: "البيئة",
        words: [
          ["La natura", "الطبيعة"],
          ["L'acqua", "الماء"],
          ["L'aria", "الهواء"],
          ["L'inquinamento", "التلوث"]
        ]
      },
      {
        title: "Lo sport",
        arabic: "الرياضة",
        words: [
          ["Il calcio", "كرة القدم"],
          ["La squadra", "الفريق"],
          ["Il giocatore", "اللاعب"],
          ["La partita", "المباراة"]
        ]
      }
    ]
  }
};

function lesson() {
  result.innerHTML = `
    <h2>📚 Scegli la classe</h2>
    <button onclick="showYear('2AS')">Seconda classe – السنة الثانية</button>
    <button onclick="showYear('3AS')">Terza classe – السنة الثالثة</button>
  `;
}

function showYear(year) {
  const data = program[year];

  result.innerHTML = `
    <h2>${data.title}</h2>
    <h3>${data.arabic}</h3>
    ${data.units.map((unit, i) => `
      <div class="card">
        <h3>${i + 1}. ${unit.title}</h3>
        <p>${unit.arabic}</p>
        <button onclick="showUnit('${year}', ${i})">
          Apri lezione – افتح الدرس
        </button>
      </div>
    `).join("")}
    <button onclick="lesson()">Indietro – رجوع</button>
  `;
}

function showUnit(year, index) {
  const unit = program[year].units[index];

  result.innerHTML = `
    <h2>${unit.title}</h2>
    <h3>${unit.arabic}</h3>
    <h3>Vocabolario – المفردات</h3>
    ${unit.words.map(word => `
      <p><strong>${word[0]}</strong> = ${word[1]}</p>
    `).join("")}
    <button onclick="showYear('${year}')">
      Indietro – رجوع
    </button>
  `;
}

function words() {
  lesson();
}

function quiz() {
  result.innerHTML = `
    <h2>Esercizio – تمرين</h2>
    <p>Che cosa significa "La scuola"?</p>
    <button onclick="check(true)">المدرسة</button>
    <button onclick="check(false)">المنزل</button>
  `;
}

function check(correct) {
  result.innerHTML = correct
    ? "<h2>✅ Risposta corretta!</h2><p>إجابة صحيحة!</p>"
    : "<h2>❌ Riprova!</h2><p>حاول مرة أخرى.</p>";
}

function test() {
  quiz();
}
