// ============================================================================
// ESTADO GLOBAL DE LA WEB INTERACTIVA
// ============================================================================
let currentAccent = '#FFFFFF';
let calcUnit = 'KG';
let timerInterval = null;
let timerSeconds = 90;
let timerRunning = false;
let widgetCalMode = '1W';

// ============================================================================
// SELECTOR DE TEMA OLED EN VIVO
// ============================================================================
function setAccentTheme(hexColor, labelName, btnElement) {
    currentAccent = hexColor;
    document.documentElement.style.setProperty('--accent', hexColor);
    document.getElementById('theme-label').textContent = labelName;

    document.querySelectorAll('.theme-dot').forEach(dot => dot.classList.remove('active'));
    if (btnElement) btnElement.classList.add('active');
}

// ============================================================================
// SIMULADOR INTERACTIVO DEL TELÉFONO ANDROID
// ============================================================================
const phoneScreens = {
    train: () => `
        <div class="rounded-2xl border border-zinc-800 bg-zinc-950 p-3">
            <div class="flex items-center justify-between">
                <span class="accent-text text-[10px] font-extrabold uppercase tracking-wider">🔗 Superserie A</span>
                <span class="text-[10px] text-zinc-500">4 series · 90s</span>
            </div>
            <p class="mt-1 text-xs font-bold text-white">1. Press Banca Inclinado Mancuernas</p>
            <p class="accent-text mt-1 text-[10px] font-semibold">📌 Nota: Banco a 30°, escápulas retraídas</p>
            <div class="mt-2 grid grid-cols-3 gap-1.5 text-center font-mono text-[11px]">
                <div class="rounded-lg bg-black py-1 text-zinc-300">34 kg × 10</div>
                <div class="rounded-lg bg-black py-1 text-zinc-300">36 kg × 8</div>
                <div class="accent-bg rounded-lg py-1 font-bold text-black">✓ Lista</div>
            </div>
        </div>

        <div class="rounded-2xl border border-zinc-800 bg-zinc-950 p-3">
            <p class="text-xs font-bold text-white">2. Aperturas en Polea Alta</p>
            <p class="mt-1 text-[10px] text-zinc-400">Sin descanso tras Press Inclinado</p>
            <div class="mt-2 grid grid-cols-3 gap-1.5 text-center font-mono text-[11px]">
                <div class="rounded-lg bg-black py-1 text-zinc-300">15 kg × 12</div>
                <div class="rounded-lg bg-black py-1 text-zinc-300">15 kg × 12</div>
                <div class="rounded-lg border border-zinc-800 bg-black py-1 text-zinc-400">+ Serie</div>
            </div>
        </div>
    `,
    calendar: () => {
        let widgetBody = '';
        if (widgetCalMode === '1D') {
            widgetBody = `<p class="text-xs font-bold text-white">✅ Hoy entrenado · Racha 12 días</p>`;
        } else if (widgetCalMode === '1W') {
            const days = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];
            const done = [true, true, false, true, true, true, false];
            widgetBody = `
                <div class="grid grid-cols-7 gap-1 text-center">
                    ${days.map((d, i) => `
                        <div>
                            <p class="text-[9px] text-zinc-500">${d}</p>
                            <p class="mt-0.5 text-xs">${done[i] ? '🟢' : '⚫'}</p>
                        </div>
                    `).join('')}
                </div>
            `;
        } else {
            widgetBody = `<p class="text-xs font-bold text-white">📅 19 / 30 días entrenados este mes</p>`;
        }

        return `
            <div class="rounded-2xl border border-zinc-800 bg-zinc-950 p-3">
                <div class="mb-2 flex items-center justify-between">
                    <span class="accent-text text-[10px] font-extrabold uppercase">Widget Glance</span>
                    <div class="flex gap-1 text-[10px] font-bold">
                        <button onclick="setWidgetMode('1D')" class="rounded px-1.5 py-0.5 ${widgetCalMode === '1D' ? 'accent-bg text-black' : 'bg-black text-zinc-400'}">1D</button>
                        <button onclick="setWidgetMode('1W')" class="rounded px-1.5 py-0.5 ${widgetCalMode === '1W' ? 'accent-bg text-black' : 'bg-black text-zinc-400'}">1S</button>
                        <button onclick="setWidgetMode('1M')" class="rounded px-1.5 py-0.5 ${widgetCalMode === '1M' ? 'accent-bg text-black' : 'bg-black text-zinc-400'}">1M</button>
                    </div>
                </div>
                ${widgetBody}
            </div>
            <div class="rounded-2xl border border-zinc-900 bg-zinc-950 p-3">
                <p class="text-xs font-bold">Constancia mensual</p>
                <p class="mt-1 text-[11px] text-zinc-400">Toca 1D, 1S o 1M arriba para cambiar la vista del widget igual que en tu escritorio Android.</p>
            </div>
        `;
    },
    nutrition: () => `
        <div class="rounded-2xl border border-zinc-900 bg-zinc-950 p-3.5">
            <div class="flex items-baseline justify-between">
                <span class="text-xs font-bold">Objetivo diario</span>
                <span class="accent-text font-mono text-sm font-black">2.420 / 2.650 kcal</span>
            </div>
            <div class="mt-3 space-y-2.5 text-[11px]">
                <div>
                    <div class="flex justify-between text-zinc-400"><span>Proteína</span><span class="font-mono text-white">168 / 175 g</span></div>
                    <div class="mt-1 h-1.5 w-full rounded-full bg-black"><div class="accent-bg h-1.5 rounded-full" style="width: 94%"></div></div>
                </div>
                <div>
                    <div class="flex justify-between text-zinc-400"><span>Carbohidratos</span><span class="font-mono text-white">270 / 310 g</span></div>
                    <div class="mt-1 h-1.5 w-full rounded-full bg-black"><div class="accent-bg h-1.5 rounded-full" style="width: 85%"></div></div>
                </div>
                <div>
                    <div class="flex justify-between text-zinc-400"><span>Grasas</span><span class="font-mono text-white">68 / 75 g</span></div>
                    <div class="mt-1 h-1.5 w-full rounded-full bg-black"><div class="accent-bg h-1.5 rounded-full" style="width: 90%"></div></div>
                </div>
            </div>
        </div>
    `,
    ranks: () => `
        <div class="rounded-2xl border border-zinc-900 bg-zinc-950 p-3.5">
            <div class="flex items-center justify-between">
                <div>
                    <p class="text-[10px] font-bold uppercase text-zinc-500">Rango Global</p>
                    <p class="accent-text text-base font-black">Atleta Avanzado</p>
                </div>
                <span class="rounded-xl border border-zinc-800 bg-black px-2.5 py-1 font-mono text-xs font-bold">🪙 420</span>
            </div>
            <div class="mt-3 space-y-2 text-[11px]">
                <div class="flex justify-between rounded-lg bg-black px-2.5 py-1.5"><span>Pecho</span><span class="accent-text font-bold">Élite</span></div>
                <div class="flex justify-between rounded-lg bg-black px-2.5 py-1.5"><span>Espalda</span><span class="font-bold text-white">Avanzado</span></div>
                <div class="flex justify-between rounded-lg bg-black px-2.5 py-1.5"><span>Piernas</span><span class="font-bold text-zinc-300">Intermedio</span></div>
            </div>
        </div>
    `
};

function switchPhoneTab(tabKey, btnElement) {
    const container = document.getElementById('phone-screen');
    if (container && phoneScreens[tabKey]) {
        container.innerHTML = phoneScreens[tabKey]();
    }

    document.querySelectorAll('.phone-nav').forEach(btn => {
        btn.classList.remove('active', 'accent-text', 'bg-zinc-900');
        btn.classList.add('text-zinc-500');
    });

    if (btnElement) {
        btnElement.classList.add('active', 'accent-text', 'bg-zinc-900');
        btnElement.classList.remove('text-zinc-500');
    }
}

function setWidgetMode(mode) {
    widgetCalMode = mode;
    const container = document.getElementById('phone-screen');
    if (container) container.innerHTML = phoneScreens.calendar();
}

function togglePhoneTimer() {
    const btn = document.getElementById('phone-timer-btn');
    if (timerRunning) {
        clearInterval(timerInterval);
        timerRunning = false;
        timerSeconds = 90;
        btn.textContent = '⏱️ 01:30';
        return;
    }

    timerRunning = true;
    timerInterval = setInterval(() => {
        timerSeconds--;
        if (timerSeconds <= 0) {
            clearInterval(timerInterval);
            timerRunning = false;
            timerSeconds = 90;
            btn.textContent = '🔔 ¡Listo!';
            setTimeout(() => { btn.textContent = '⏱️ 01:30'; }, 2000);
        } else {
            const m = String(Math.floor(timerSeconds / 60)).padStart(2, '0');
            const s = String(timerSeconds % 60).padStart(2, '0');
            btn.textContent = `⏱️ ${m}:${s}`;
        }
    }, 1000);
}

// ============================================================================
// CALCULADORA DE 1RM (FÓRMULA EPLEY EXACTA COMO EN LA APP)
// ============================================================================
function setCalcUnit(unit) {
    const weightInput = document.getElementById('calc-weight');
    const currentVal = parseFloat(weightInput.value) || 0;

    if (unit !== calcUnit && currentVal > 0) {
        weightInput.value = unit === 'LB'
            ? (currentVal * 2.20462).toFixed(1)
            : (currentVal / 2.20462).toFixed(1);
    }

    calcUnit = unit;
    document.getElementById('calc-unit-label').textContent = unit;

    const btnKg = document.getElementById('unit-kg');
    const btnLb = document.getElementById('unit-lb');

    if (unit === 'KG') {
        btnKg.className = 'accent-bg rounded-lg px-3 py-1.5 text-black';
        btnLb.className = 'rounded-lg px-3 py-1.5 text-zinc-400';
    } else {
        btnLb.className = 'accent-bg rounded-lg px-3 py-1.5 text-black';
        btnKg.className = 'rounded-lg px-3 py-1.5 text-zinc-400';
    }

    calculate1RM();
}

function calculate1RM() {
    const weight = parseFloat(document.getElementById('calc-weight').value) || 0;
    const reps = parseInt(document.getElementById('calc-reps').value, 10) || 1;
    const unitSuffix = calcUnit.toLowerCase();

    const oneRepMax = reps === 1 ? weight : weight * (1 + reps / 30);

    document.getElementById('res-1rm').textContent = `${oneRepMax.toFixed(1)} ${unitSuffix}`;
    document.getElementById('res-90').textContent = `${(oneRepMax * 0.90).toFixed(1)} ${unitSuffix}`;
    document.getElementById('res-80').textContent = `${(oneRepMax * 0.80).toFixed(1)} ${unitSuffix}`;
    document.getElementById('res-70').textContent = `${(oneRepMax * 0.70).toFixed(1)} ${unitSuffix}`;
}

// ============================================================================
// PLANES DE SUSCRIPCIÓN (MENSUAL / ANUAL)
// ============================================================================
function setBillingCycle(cycle) {
    const btnMonthly = document.getElementById('bill-monthly');
    const btnYearly = document.getElementById('bill-yearly');
    const priceEl = document.getElementById('pro-price');
    const subtextEl = document.getElementById('pro-subtext');
    const badgeEl = document.getElementById('billing-badge');

    if (cycle === 'monthly') {
        btnMonthly.className = 'accent-bg rounded-lg px-4 py-2 text-black';
        btnYearly.className = 'rounded-lg px-4 py-2 text-zinc-400';
        priceEl.textContent = '4,99 €';
        subtextEl.textContent = 'Cancela cuando quieras sin compromiso';
        badgeEl.textContent = 'Facturado mensualmente';
    } else {
        btnYearly.className = 'accent-bg rounded-lg px-4 py-2 text-black';
        btnMonthly.className = 'rounded-lg px-4 py-2 text-zinc-400';
        priceEl.textContent = '2,91 €';
        subtextEl.textContent = 'Pago único anual de 34,99 € (ahorras 24,89 €)';
        badgeEl.textContent = 'Facturado anualmente';
    }
}

// ============================================================================
// LISTA DE ESPERA & MODALES
// ============================================================================
function handleWaitlistSubmit(event) {
    event.preventDefault();
    const emailInput = document.getElementById('wl-email');
    if (!emailInput.value.trim()) return;

    const countEl = document.getElementById('waitlist-count');
    countEl.textContent = parseInt(countEl.textContent, 10) + 1;

    const randomCode = Math.floor(1000 + Math.random() * 9000);
    document.getElementById('founder-code').textContent = `FP-FOUNDER-${randomCode}`;
    document.getElementById('waitlist-success').classList.remove('hidden');
    emailInput.value = '';
}

function copyFounderCode() {
    const code = document.getElementById('founder-code').textContent;
    navigator.clipboard.writeText(code);
    alert(`Código ${code} copiado al portapapeles.`);
}

function openModal(id) {
    const modal = document.getElementById(id);
    if (modal) {
        modal.classList.remove('hidden');
        modal.classList.add('flex');
    }
}

function closeModal(id) {
    const modal = document.getElementById(id);
    if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    }
}

// Inicializar pantalla por defecto al cargar
document.addEventListener('DOMContentLoaded', () => {
    switchPhoneTab('train', document.querySelector('.phone-nav.active'));
    calculate1RM();
});
