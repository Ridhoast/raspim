// Global variables
let currentStep = 1;
let currentPage = 1;
let reportsPerPage = 10;
let allReports = [];
let filteredReports = [];
let currentReportId = null;

// Sample data for dashboard
const sampleReports = [
  {
    id: "RPT-2024-001",
    category: "fasilitas",
    title: "Kerusakan AC di Kelas 12A",
    content:
      "AC di kelas 12A sudah rusak sejak minggu lalu. Membuat suasana belajar tidak nyaman karena panas.",
    status: "belum-dibaca",
    date: "2024-01-15",
    image: null,
  },
  {
    id: "RPT-2024-002",
    category: "bullying",
    title: "Intimidasi di Kantin",
    content:
      "Ada beberapa siswa senior yang sering mengintimidasi siswa junior di area kantin saat jam istirahat.",
    status: "diproses",
    date: "2024-01-14",
    image: null,
  },
  {
    id: "RPT-2024-003",
    category: "saran",
    title: "Saran Perbaikan Wifi Sekolah",
    content:
      "Wifi sekolah sering lambat dan putus-putus. Mungkin bisa ditingkatkan kualitasnya untuk mendukung pembelajaran digital.",
    status: "selesai",
    date: "2024-01-13",
    image: null,
  },
  {
    id: "RPT-2024-004",
    category: "akademik",
    title: "Jadwal Ujian Bentrok",
    content:
      "Jadwal ujian matematika dan fisika bentrok di hari yang sama. Mohon bisa diatur ulang.",
    status: "diproses",
    date: "2024-01-12",
    image: null,
  },
  {
    id: "RPT-2024-005",
    category: "ekstrakurikuler",
    title: "Peralatan Basket Rusak",
    content:
      "Ring basket di lapangan sudah rusak dan perlu diperbaiki. Mengganggu latihan ekstrakurikuler basket.",
    status: "belum-dibaca",
    date: "2024-01-11",
    image: null,
  },
];

// Initialize when DOM is loaded
document.addEventListener("DOMContentLoaded", function () {
  initializeNavigation();
  initializeCurrentPage();
});

// Navigation functionality
function initializeNavigation() {
  const navToggle = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("nav-menu");

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", function () {
      navMenu.classList.toggle("active");
      navToggle.classList.toggle("active");
    });

    // Close menu when clicking on links
    document.querySelectorAll(".nav-link").forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("active");
        navToggle.classList.remove("active");
      });
    });
  }
}

// Initialize page-specific functionality
function initializeCurrentPage() {
  const currentPath = window.location.pathname;

  if (currentPath.includes("form.html") || currentPath.includes("form")) {
    initializeForm();
  } else if (
    currentPath.includes("success.html") ||
    currentPath.includes("success")
  ) {
    initializeSuccess();
  } else if (currentPath.includes("faq.html") || currentPath.includes("faq")) {
    initializeFAQ();
  } else if (
    currentPath.includes("dashboard.html") ||
    currentPath.includes("dashboard")
  ) {
    initializeDashboard();
  }
}

// Form functionality
function initializeForm() {
  const form = document.getElementById("report-form");
  const contentTextarea = document.getElementById("content");
  const charCount = document.getElementById("char-count");

  if (contentTextarea && charCount) {
    contentTextarea.addEventListener("input", function () {
      const count = this.value.length;
      charCount.textContent = count;

      if (count > 1000) {
        charCount.style.color = "#ef4444";
      } else {
        charCount.style.color = "#6b7280";
      }
    });
  }

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      submitReport();
    });
  }
}

function nextStep() {
  if (currentStep === 1) {
    const selectedCategory = document.querySelector(
      'input[name="category"]:checked'
    );
    if (!selectedCategory) {
      alert("Silakan pilih kategori laporan terlebih dahulu.");
      return;
    }
  } else if (currentStep === 2) {
    const content = document.getElementById("content").value.trim();
    if (!content) {
      alert("Silakan isi laporan terlebih dahulu.");
      return;
    }
    updateConfirmation();
  }

  if (currentStep < 3) {
    // Hide current step
    document.getElementById(`step-${currentStep}`).classList.remove("active");
    document
      .querySelector(`[data-step="${currentStep}"]`)
      .classList.remove("active");
    document
      .querySelector(`[data-step="${currentStep}"]`)
      .classList.add("completed");

    // Update progress line
    const progressLines = document.querySelectorAll(".progress-line");
    if (progressLines[currentStep - 1]) {
      progressLines[currentStep - 1].classList.add("completed");
    }

    // Show next step
    currentStep++;
    document.getElementById(`step-${currentStep}`).classList.add("active");
    document
      .querySelector(`[data-step="${currentStep}"]`)
      .classList.add("active");

    // Update step numbers for completed steps
    const completedSteps = document.querySelectorAll(
      ".progress-step.completed .step-number"
    );
    completedSteps.forEach((step) => {
      step.innerHTML = "✓";
    });
  }
}

function prevStep() {
  if (currentStep > 1) {
    // Hide current step
    document.getElementById(`step-${currentStep}`).classList.remove("active");
    document
      .querySelector(`[data-step="${currentStep}"]`)
      .classList.remove("active");

    // Show previous step
    currentStep--;
    document.getElementById(`step-${currentStep}`).classList.add("active");
    document
      .querySelector(`[data-step="${currentStep}"]`)
      .classList.add("active");
    document
      .querySelector(`[data-step="${currentStep}"]`)
      .classList.remove("completed");

    // Update progress line
    const progressLines = document.querySelectorAll(".progress-line");
    if (progressLines[currentStep - 1]) {
      progressLines[currentStep - 1].classList.remove("completed");
    }

    // Reset step number
    document.querySelector(
      `[data-step="${currentStep}"] .step-number`
    ).innerHTML = currentStep;
  }
}

function updateConfirmation() {
  const category = document.querySelector('input[name="category"]:checked');
  const title = document.getElementById("title").value;
  const content = document.getElementById("content").value;
  const image = document.getElementById("image").files[0];

  // Update confirmation display
  document.getElementById("confirm-category").textContent = getCategoryName(
    category.value
  );
  document.getElementById("confirm-title").textContent = title || "-";
  document.getElementById("confirm-content").textContent = content;
  document.getElementById("confirm-image").textContent = image
    ? image.name
    : "Tidak ada gambar";
}

function getCategoryName(value) {
  const categories = {
    fasilitas: "Fasilitas Sekolah",
    akademik: "Akademik",
    bullying: "Bullying/Kekerasan",
    ekstrakurikuler: "Ekstrakurikuler",
    saran: "Saran/Ide",
    lainnya: "Lainnya",
  };
  return categories[value] || value;
}

function submitReport() {
  // Show loading state
  const submitBtn = document.querySelector('button[type="submit"]');
  const originalText = submitBtn.innerHTML;
  submitBtn.innerHTML = "<span>Mengirim...</span>";
  submitBtn.disabled = true;

  // Simulate API call
  setTimeout(() => {
    // Generate tracking ID
    const trackingId = generateTrackingId();
    localStorage.setItem("trackingId", trackingId);

    // Redirect to success page
    window.location.href = "success.html";
  }, 2000);
}

function generateTrackingId() {
  const prefix = "RPT";
  const year = new Date().getFullYear();
  const random = Math.floor(Math.random() * 1000)
    .toString()
    .padStart(3, "0");
  return `${prefix}-${year}-${random}`;
}

// Success page functionality
function initializeSuccess() {
  const trackingId = localStorage.getItem("trackingId") || generateTrackingId();
  const trackingElement = document.getElementById("tracking-id");

  if (trackingElement) {
    trackingElement.textContent = trackingId;
  }
}

function copyTrackingId() {
  const trackingId = document.getElementById("tracking-id").textContent;
  navigator.clipboard.writeText(trackingId).then(() => {
    const copyBtn = document.querySelector(".copy-btn");
    const originalText = copyBtn.innerHTML;
    copyBtn.innerHTML =
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20,6 9,17 4,12"/></svg> Tersalin!';

    setTimeout(() => {
      copyBtn.innerHTML = originalText;
    }, 2000);
  });
}

// FAQ functionality
function initializeFAQ() {
  // FAQ items are handled by toggleFAQ function
}

function toggleFAQ(element) {
  const faqItem = element.parentElement;
  const isActive = faqItem.classList.contains("active");

  // Close all FAQ items
  document.querySelectorAll(".faq-item").forEach((item) => {
    item.classList.remove("active");
  });

  // Open clicked item if it wasn't active
  if (!isActive) {
    faqItem.classList.add("active");
  }
}

// Dashboard functionality
function initializeDashboard() {
  allReports = [...sampleReports];
  filteredReports = [...allReports];
  updateStats();
  renderReports();
  updatePagination();
}

function updateStats() {
  const total = allReports.length;
  const pending = allReports.filter((r) => r.status === "belum-dibaca").length;
  const processing = allReports.filter((r) => r.status === "diproses").length;
  const completed = allReports.filter((r) => r.status === "selesai").length;

  document.getElementById("total-reports").textContent = total;
  document.getElementById("pending-reports").textContent = pending;
  document.getElementById("processing-reports").textContent = processing;
  document.getElementById("completed-reports").textContent = completed;
}

function filterReports() {
  const categoryFilter = document.getElementById("category-filter").value;
  const statusFilter = document.getElementById("status-filter").value;

  filteredReports = allReports.filter((report) => {
    const categoryMatch = !categoryFilter || report.category === categoryFilter;
    const statusMatch = !statusFilter || report.status === statusFilter;
    return categoryMatch && statusMatch;
  });

  currentPage = 1;
  renderReports();
  updatePagination();
}

function searchReports() {
  const searchTerm = document
    .getElementById("search-input")
    .value.toLowerCase();

  filteredReports = allReports.filter((report) => {
    return (
      report.id.toLowerCase().includes(searchTerm) ||
      report.title.toLowerCase().includes(searchTerm) ||
      report.content.toLowerCase().includes(searchTerm)
    );
  });

  currentPage = 1;
  renderReports();
  updatePagination();
}

function renderReports() {
  const tbody = document.getElementById("reports-tbody");
  const startIndex = (currentPage - 1) * reportsPerPage;
  const endIndex = startIndex + reportsPerPage;
  const reportsToShow = filteredReports.slice(startIndex, endIndex);

  tbody.innerHTML = reportsToShow
    .map(
      (report) => `
        <tr>
            <td><strong>${report.id}</strong></td>
            <td>${getCategoryName(report.category)}</td>
            <td>${truncateText(report.title || report.content, 50)}</td>
            <td><span class="status-badge status-${
              report.status
            }">${getStatusName(report.status)}</span></td>
            <td>${formatDate(report.date)}</td>
            <td><button class="action-btn" onclick="viewReport('${
              report.id
            }')">Lihat</button></td>
        </tr>
    `
    )
    .join("");
}

function truncateText(text, maxLength) {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + "...";
}

function getStatusName(status) {
  const statuses = {
    "belum-dibaca": "Belum Dibaca",
    diproses: "Sedang Diproses",
    selesai: "Selesai",
  };
  return statuses[status] || status;
}

function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString("id-ID", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function updatePagination() {
  const totalPages = Math.ceil(filteredReports.length / reportsPerPage);
  const pageInfo = document.getElementById("page-info");
  const prevBtn = document.getElementById("prev-btn");
  const nextBtn = document.getElementById("next-btn");

  pageInfo.textContent = `Halaman ${currentPage} dari ${totalPages}`;

  prevBtn.disabled = currentPage === 1;
  nextBtn.disabled = currentPage === totalPages || totalPages === 0;
}

function changePage(direction) {
  const totalPages = Math.ceil(filteredReports.length / reportsPerPage);
  const newPage = currentPage + direction;

  if (newPage >= 1 && newPage <= totalPages) {
    currentPage = newPage;
    renderReports();
    updatePagination();
  }
}

function viewReport(reportId) {
  const report = allReports.find((r) => r.id === reportId);
  if (!report) return;

  currentReportId = reportId;

  // Populate modal
  document.getElementById("modal-id").textContent = report.id;
  document.getElementById("modal-category").textContent = getCategoryName(
    report.category
  );
  document.getElementById("modal-title").textContent = report.title || "-";
  document.getElementById("modal-content").textContent = report.content;
  document.getElementById("modal-status").value = report.status;
  document.getElementById("modal-date").textContent = formatDate(report.date);

  // Handle image
  const imageContainer = document.getElementById("modal-image-container");
  if (report.image) {
    document.getElementById("modal-image").src = report.image;
    imageContainer.style.display = "block";
  } else {
    imageContainer.style.display = "none";
  }

  // Show modal
  document.getElementById("report-modal").classList.add("active");
}

function closeModal() {
  document.getElementById("report-modal").classList.remove("active");
  currentReportId = null;
}

function updateStatus() {
  // This would typically update the status in the backend
  console.log("Status updated for report:", currentReportId);
}

function saveReport() {
  if (!currentReportId) return;

  const newStatus = document.getElementById("modal-status").value;
  const reportIndex = allReports.findIndex((r) => r.id === currentReportId);

  if (reportIndex !== -1) {
    allReports[reportIndex].status = newStatus;
    updateStats();
    renderReports();
    closeModal();

    // Show success message
    alert("Status laporan berhasil diperbarui!");
  }
}

// Close modal when clicking outside
document.addEventListener("click", function (e) {
  const modal = document.getElementById("report-modal");
  if (modal && e.target === modal) {
    closeModal();
  }
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// Add scroll effect to navbar
window.addEventListener("scroll", function () {
  const navbar = document.querySelector(".navbar");
  if (navbar) {
    if (window.scrollY > 50) {
      navbar.style.background = "rgba(255, 255, 255, 0.98)";
      navbar.style.boxShadow = "0 2px 20px rgba(0, 0, 0, 0.1)";
    } else {
      navbar.style.background = "rgba(255, 255, 255, 0.95)";
      navbar.style.boxShadow = "none";
    }
  }
});

// Add loading animation to buttons
document.addEventListener("click", function (e) {
  if (e.target.classList.contains("btn") && !e.target.disabled) {
    e.target.style.transform = "scale(0.98)";
    setTimeout(() => {
      e.target.style.transform = "";
    }, 150);
  }
});

// Add fade-in animation to elements when they come into view
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver(function (entries) {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

// Observe elements for animation
document.addEventListener("DOMContentLoaded", function () {
  const animatedElements = document.querySelectorAll(
    ".feature-card, .stat-card, .faq-item"
  );
  animatedElements.forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(20px)";
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    observer.observe(el);
  });
});
