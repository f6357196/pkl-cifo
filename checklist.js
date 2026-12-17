const checklistPKL = [
  { no: 1, kategori: "Fundamental Pemrograman", materi: "Logika dasar (percabangan & perulangan)", prioritas: "Wajib", tahapDasar: false, tahapLanjutan: true, paham: false },
  { no: 2, kategori: "Fundamental Pemrograman", materi: "Struktur data dasar (array, object)", prioritas: "Wajib", tahapDasar: true, tahapLanjutan: false, paham: false },
  { no: 3, kategori: "Fundamental Pemrograman", materi: "Konsep OOP dasar (class, object, method)", prioritas: "Opsional", tahapDasar: false, tahapLanjutan: true, paham: false },
  { no: 4, kategori: "Version Control", materi: "Git dasar (clone, add, commit, push, pull)", prioritas: "Wajib", tahapDasar: true, tahapLanjutan: false, paham: false },
  { no: 5, kategori: "Version Control", materi: "Branching & merge", prioritas: "Wajib", tahapDasar: false, tahapLanjutan: true, paham: false },
  { no: 6, kategori: "Frontend - HTML/CSS", materi: "HTML5 (struktur, semantic tag, form)", prioritas: "Wajib", tahapDasar: false, tahapLanjutan: false, paham: true },
  { no: 7, kategori: "Frontend - HTML/CSS", materi: "CSS3 (selector, box model)", prioritas: "Wajib", tahapDasar: false, tahapLanjutan: false, paham: true },
  { no: 8, kategori: "Frontend - HTML/CSS", materi: "Responsive design (flexbox/grid)", prioritas: "Opsional", tahapDasar: false, tahapLanjutan: true, paham: false },
  { no: 9, kategori: "Frontend - HTML/CSS", materi: "CSS framework (Bootstrap/Tailwind)", prioritas: "Opsional", tahapDasar: false, tahapLanjutan: true, paham: false },
  { no: 10, kategori: "Frontend - JavaScript", materi: "JS dasar (variabel, function, array method)", prioritas: "Wajib", tahapDasar: true, tahapLanjutan: false, paham: false },
  { no: 11, kategori: "Frontend - JavaScript", materi: "DOM manipulation & event handling", prioritas: "Wajib", tahapDasar: true, tahapLanjutan: false, paham: false },
  { no: 12, kategori: "Frontend - JavaScript", materi: "Fetch API / AJAX dasar", prioritas: "Opsional", tahapDasar: false, tahapLanjutan: true, paham: false },
  { no: 13, kategori: "Backend", materi: "Instalasi & konfigurasi local server (XAMPP/Laragon)", prioritas: "Wajib", tahapDasar: false, tahapLanjutan: true, paham: false },
  { no: 14, kategori: "Backend", materi: "Bahasa backend dasar (PHP dasar)", prioritas: "Wajib", tahapDasar: false, tahapLanjutan: true, paham: false },
  { no: 15, kategori: "Backend", materi: "Framework backend (Laravel: routing, controller, model, blade)", prioritas: "Opsional", tahapDasar: false, tahapLanjutan: true, paham: false },
  { no: 16, kategori: "Backend", materi: "Konsep REST API (HTTP method, status code)", prioritas: "Wajib", tahapDasar: false, tahapLanjutan: true, paham: false },
  { no: 17, kategori: "Database", materi: "Teori Database Dasar", prioritas: "Wajib", tahapDasar: false, tahapLanjutan: false, paham: true },
  { no: 18, kategori: "Database", materi: "Normalisasi Database", prioritas: "Wajib", tahapDasar: false, tahapLanjutan: true, paham: false },
  { no: 19, kategori: "Database", materi: "SQL dasar (SELECT, INSERT, UPDATE, DELETE)", prioritas: "Wajib", tahapDasar: false, tahapLanjutan: true, paham: false },
  { no: 20, kategori: "Database", materi: "DDL & DML", prioritas: "Wajib", tahapDasar: true, tahapLanjutan: false, paham: false },
  { no: 21, kategori: "Database", materi: "Procedural & View", prioritas: "Wajib", tahapDasar: true, tahapLanjutan: false, paham: false },
  { no: 22, kategori: "Database", materi: "Relasi tabel & JOIN", prioritas: "Wajib", tahapDasar: true, tahapLanjutan: false, paham: false },
  { no: 23, kategori: "Database", materi: "Desain ERD sederhana", prioritas: "Opsional", tahapDasar: true, tahapLanjutan: false, paham: false },
  { no: 24, kategori: "Database", materi: "ORM", prioritas: "Wajib", tahapDasar: false, tahapLanjutan: true, paham: false },
  { no: 25, kategori: "Framework", materi: "Membuat website menggunakan framework (Express.JS dan React.JS)", prioritas: "Wajib", tahapDasar: false, tahapLanjutan: false, paham: false },
  { no: 26, kategori: "Tools & Workflow", materi: "Code editor (VSCode dasar & extension)", prioritas: "Wajib", tahapDasar: true, tahapLanjutan: false, paham: false },
  { no: 27, kategori: "Tools & Workflow", materi: "Testing API pakai Postman", prioritas: "Wajib", tahapDasar: true, tahapLanjutan: false, paham: false },
  { no: 28, kategori: "Tools & Workflow", materi: "Command line dasar", prioritas: "Wajib", tahapDasar: true, tahapLanjutan: false, paham: false },
  { no: 29, kategori: "Tools & Workflow", materi: "Debugging dasar (console log, breakpoint)", prioritas: "Wajib", tahapDasar: false, tahapLanjutan: true, paham: false },
  { no: 30, kategori: "Dokumentasi & Soft Skill", materi: "Menulis dokumentasi teknis sederhana", prioritas: "Wajib", tahapDasar: true, tahapLanjutan: false, paham: false },
  { no: 31, kategori: "Dokumentasi & Soft Skill", materi: "Membuat laporan bug/ticket", prioritas: "Opsional", tahapDasar: true, tahapLanjutan: false, paham: false },
  { no: 32, kategori: "Dokumentasi & Soft Skill", materi: "Presentasi hasil kerja", prioritas: "Opsional", tahapDasar: false, tahapLanjutan: true, paham: false },
  { no: 33, kategori: "Tahap Lanjutan", materi: "Autentikasi & otorisasi dasar (login, session/token)", prioritas: "Wajib", tahapDasar: false, tahapLanjutan: true, paham: false },
  { no: 34, kategori: "Tahap Lanjutan", materi: "Deployment dasar (hosting sederhana)", prioritas: "Wajib", tahapDasar: false, tahapLanjutan: true, paham: false },
  { no: 35, kategori: "Tahap Lanjutan", materi: "Version control lanjutan (pull request, code review)", prioritas: "Wajib", tahapDasar: false, tahapLanjutan: true, paham: false },
  { no: 36, kategori: "Tahap Lanjutan", materi: "Implementasi AI", prioritas: "Opsional", tahapDasar: false, tahapLanjutan: true, paham: false }
];

function rekapChecklist(data) {
  const wajib = data.filter((item) => item.prioritas === "Wajib").length;
  const opsional = data.filter((item) => item.prioritas === "Opsional").length;
  const tahapDasar = data.filter((item) => item.tahapDasar).length;
  const tahapLanjutan = data.filter((item) => item.tahapLanjutan).length;
  const paham = data.filter((item) => item.paham).length;

  console.log("Total item:", data.length);
  console.log("Wajib:", wajib, "| Opsional:", opsional);
  console.log("Tahap Dasar:", tahapDasar, "| Tahap Lanjutan:", tahapLanjutan, "| Paham:", paham);
}

rekapChecklist(checklistPKL);