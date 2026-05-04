// ===== TABS =====
function switchTab(group, tab, evt) {
    document.querySelectorAll(`[id^="${group}-"]`).forEach(el => el.classList.remove('active'));
    document.querySelectorAll(`[id="${group}-${tab}"]`).forEach(el => el.classList.add('active'));

    const source = evt?.target || window.event?.target;
    if (source) {
        const tabs = source.closest('.tabs');
        if (tabs) tabs.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
        source.classList.add('active');
    }
}

// ===== ACCORDION =====
function toggleAccordion(header) {
    header.classList.toggle('open');
    const body = header.nextElementSibling;
    body.classList.toggle('open');
}

// ===== PROGRESS BARS ANIMATION =====
function animateProgressBars() {
    document.querySelectorAll('.progress-fill').forEach(bar => {
        const width = bar.getAttribute('data-width');
        bar.style.width = '0%';
        setTimeout(() => { bar.style.width = width + '%'; }, 300);
    });
}
setTimeout(animateProgressBars, 500);

// ===== NAV ACTIVE =====
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('nav a');
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (window.scrollY >= sectionTop) current = section.getAttribute('id');
    });
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) link.classList.add('active');
    });
});

// ===== CHARTS =====
Chart.defaults.font.family = "'Segoe UI', Arial, sans-serif";
Chart.defaults.color = '#7f8c8d';

// 1. Legal Status Chart
const legalCtx = document.getElementById('legalChart').getContext('2d');
new Chart(legalCtx, {
    type: 'bar',
    data: {
        labels: ['TCDD\n(Ulusal Demiryolu)', 'Metro İstanbul', 'Şehir İçi\nTramvay', 'Özel Demiryolu\nİşletmecileri', 'AB Direktifi\n2007/59/EC'],
        datasets: [{
            label: 'Yasal Zorunluluk',
            data: [0, 0, 0, 0, 0],
            backgroundColor: 'rgba(231, 76, 60, 0.7)',
            borderColor: '#c0392b',
            borderWidth: 2,
            borderRadius: 6,
        }, {
            label: 'Operasyonel Şart (İşletmeci)',
            data: [0, 95, 80, 60, 0],
            backgroundColor: 'rgba(243, 156, 18, 0.7)',
            borderColor: '#e67e22',
            borderWidth: 2,
            borderRadius: 6,
        }, {
            label: 'Zorunluluk Yok / Opsiyonel',
            data: [100, 5, 20, 40, 100],
            backgroundColor: 'rgba(39, 174, 96, 0.7)',
            borderColor: '#27ae60',
            borderWidth: 2,
            borderRadius: 6,
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { position: 'bottom' },
            title: { display: true, text: 'Karayolu Ehliyetinin Sektörel Yasal Statüsü (%)', font: { size: 13 } }
        },
        scales: {
            x: { stacked: true, grid: { display: false } },
            y: { stacked: true, max: 100, ticks: { callback: v => v + '%' } }
        }
    }
});

// 2. Radar Chart
const radarCtx = document.getElementById('radarChart').getContext('2d');
new Chart(radarCtx, {
    type: 'radar',
    data: {
        labels: ['Sinyal Mantığı', 'Hız Denetimi', 'Trafik Bilinci', 'Risk Algısı', 'Fren Tekniği', 'Araç Dinamiği', 'Stres Yönetimi', 'Mevzuat Bilgisi'],
        datasets: [{
            label: 'Karayolu Sistemi',
            data: [70, 40, 90, 85, 30, 25, 80, 60],
            backgroundColor: 'rgba(46, 125, 158, 0.2)',
            borderColor: '#2e7d9e',
            borderWidth: 2,
            pointBackgroundColor: '#2e7d9e',
        }, {
            label: 'Demiryolu Sistemi',
            data: [90, 95, 75, 80, 90, 95, 70, 90],
            backgroundColor: 'rgba(230, 126, 34, 0.2)',
            borderColor: '#e67e22',
            borderWidth: 2,
            pointBackgroundColor: '#e67e22',
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { position: 'bottom' },
            title: { display: true, text: 'Karayolu ve Demiryolu Sistem Yetkinlik Karşılaştırması', font: { size: 13 } }
        },
        scales: {
            r: {
                beginAtZero: true,
                max: 100,
                ticks: { display: false },
                grid: { color: 'rgba(0,0,0,0.08)' }
            }
        }
    }
});

// 3. Psychotechnical Chart
const psyCtx = document.getElementById('psyChart').getContext('2d');
new Chart(psyCtx, {
    type: 'bar',
    data: {
        labels: ['Seçici Dikkat', 'Bölünmüş Dikkat', 'Reaksiyon Süresi', 'El-Göz Koordinasyonu', 'Risk Algısı', 'Görsel Tarama'],
        datasets: [{
            label: 'Karayolu Deneyimli Aday',
            data: [82, 78, 85, 80, 88, 84],
            backgroundColor: 'rgba(46, 125, 158, 0.8)',
            borderColor: '#2e7d9e',
            borderWidth: 2,
            borderRadius: 6,
        }, {
            label: 'Deneyimsiz Aday',
            data: [65, 60, 68, 70, 58, 62],
            backgroundColor: 'rgba(189, 195, 199, 0.8)',
            borderColor: '#95a5a6',
            borderWidth: 2,
            borderRadius: 6,
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { position: 'bottom' },
            title: { display: true, text: 'Psikoteknik Test Performansı Karşılaştırması (Tahmini Skor, 100 üzerinden)', font: { size: 13 } }
        },
        scales: {
            y: { beginAtZero: true, max: 100, ticks: { callback: v => v + ' puan' } },
            x: { grid: { display: false } }
        }
    }
});

// 4. Adaptation Chart
const adaptCtx = document.getElementById('adaptChart').getContext('2d');
new Chart(adaptCtx, {
    type: 'line',
    data: {
        labels: ['Hafta 1', 'Hafta 2', 'Hafta 4', 'Hafta 6', 'Hafta 8', 'Hafta 10', 'Hafta 12', 'Hafta 16'],
        datasets: [{
            label: 'Karayolu Deneyimli Aday',
            data: [45, 58, 70, 78, 84, 88, 91, 94],
            borderColor: '#2e7d9e',
            backgroundColor: 'rgba(46, 125, 158, 0.1)',
            borderWidth: 3,
            fill: true,
            tension: 0.4,
            pointBackgroundColor: '#2e7d9e',
            pointRadius: 5,
        }, {
            label: 'Deneyimsiz Aday',
            data: [30, 40, 52, 62, 70, 76, 82, 88],
            borderColor: '#e67e22',
            backgroundColor: 'rgba(230, 126, 34, 0.1)',
            borderWidth: 3,
            fill: true,
            tension: 0.4,
            pointBackgroundColor: '#e67e22',
            pointRadius: 5,
        }, {
            label: 'Yeterlilik Eşiği (70 puan)',
            data: [70, 70, 70, 70, 70, 70, 70, 70],
            borderColor: '#c0392b',
            borderWidth: 2,
            borderDash: [8, 4],
            fill: false,
            pointRadius: 0,
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { position: 'bottom' },
            title: { display: true, text: 'Raylı Sistem Eğitiminde Adaptasyon Eğrisi (Tahmini Yetkinlik Skoru)', font: { size: 13 } }
        },
        scales: {
            y: { beginAtZero: false, min: 20, max: 100, ticks: { callback: v => v + ' puan' } },
            x: { grid: { color: 'rgba(0,0,0,0.05)' } }
        }
    }
});

// 5. Braking Distance Chart
const brakeCtx = document.getElementById('brakeChart').getContext('2d');
new Chart(brakeCtx, {
    type: 'bar',
    data: {
        labels: ['Otomobil\n(1.5 ton)', 'Kamyon\n(40 ton, 80 km/s)', 'Metro Vagonu\n(40-50 ton)', 'Yolcu Treni\n(~500 ton)', 'Yük Treni\n(~5.000 ton)'],
        datasets: [{
            label: 'Fren Mesafesi (metre)',
            data: [40, 100, 300, 1500, 1800],
            backgroundColor: [
                'rgba(39, 174, 96, 0.8)',
                'rgba(243, 156, 18, 0.8)',
                'rgba(230, 126, 34, 0.8)',
                'rgba(192, 57, 43, 0.8)',
                'rgba(142, 68, 173, 0.8)',
            ],
            borderColor: ['#27ae60', '#e67e22', '#d35400', '#c0392b', '#8e44ad'],
            borderWidth: 2,
            borderRadius: 8,
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        indexAxis: 'y',
        plugins: {
            legend: { display: false },
            title: { display: true, text: 'Araç Türlerine Göre Tahmini Fren Mesafesi (100 km/s hızda, metre)', font: { size: 13 } },
            tooltip: {
                callbacks: {
                    label: ctx => `${ctx.parsed.x} metre`
                }
            }
        },
        scales: {
            x: { ticks: { callback: v => v + ' m' }, grid: { color: 'rgba(0,0,0,0.05)' } },
            y: { grid: { display: false } }
        }
    }
});

// 6. Summary Chart
const summaryCtx = document.getElementById('summaryChart').getContext('2d');
new Chart(summaryCtx, {
    type: 'doughnut',
    data: {
        labels: [
            'Pozitif Transfer (Bilişsel Yetkinlikler)',
            'Negatif Transfer Riski (Yeniden Kalibrasyon)',
            'Nötr / Bağımsız Yetkinlikler'
        ],
        datasets: [{
            data: [42, 28, 30],
            backgroundColor: [
                'rgba(39, 174, 96, 0.85)',
                'rgba(192, 57, 43, 0.85)',
                'rgba(149, 165, 166, 0.85)',
            ],
            borderColor: ['#27ae60', '#c0392b', '#95a5a6'],
            borderWidth: 3,
            hoverOffset: 8,
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { position: 'bottom' },
            title: { display: true, text: 'Karayolu Deneyiminin Raylı Sistem Eğitimine Etkisi — Genel Dağılım', font: { size: 13 } },
            tooltip: {
                callbacks: {
                    label: ctx => `${ctx.label}: %${ctx.parsed}`
                }
            }
        }
    }
});

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
        e.preventDefault();
        const target = document.querySelector(a.getAttribute('href'));
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
});
