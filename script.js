// 1. CAMBIO DE TEMA ACENTO EN VIVO (COMO EN FITPRO)
function setAccentTheme(hex, onAccentHex, glowRgba, btnEl) {
    document.documentElement.style.setProperty('--accent', hex);
    document.documentElement.style.setProperty('--on-accent', onAccentHex);
    document.documentElement.style.setProperty('--accent-glow', glowRgba);

    document.querySelectorAll('.theme-dot').forEach(dot => {
        dot.classList.remove('ring-2', 'ring-white');
    });
    if (btnEl) {
        btnEl.classList.add('ring-2', 'ring-white');
    }
}

// 2. PESTAÑAS DEL TELÉFONO INTERACTIVO
function switchPhoneTab(tabName, btnEl) {
    const views = ['train', 'calendar', 'nutrition', 'ranks'];
    views.forEach(v => {
        const el = document.getElementById('tab-view-' + v);
        if (el) el.classList.toggle('hidden', v !== tabName);
    });

    document.querySelectorAll('.phone-nav-btn').forEach(btn => {
        btn.classList.remove('accent-text', 'font-bold');
        btn.classList.add('text-mutedGray', 'font-medium');
    });
    if (btnEl) {
        btnEl.classList.remove('text-mutedGray', 'font-medium');
        btnEl.classList.add('accent-text', 'font-bold');
    }
}

// 3. CONVERSIÓN KG / LB EN EL TELÉFONO DEMO
let phoneUnit = 'KG';
function togglePhoneUnit() {
    phoneUnit = phoneUnit === 'KG' ? 'LB' : 'KG';
    document.getElementById('phone-unit-btn').textContent = 'Unidad: ' + phoneUnit;

    document.querySelectorAll('[data-kg]').forEach(el => {
        const baseKg = parseFloat(el.getAttribute('data-kg'));
        const currentText = el.textContent;
        if (phoneUnit === 'LB') {
            const lbs = (baseKg * 2.20462).toFixed(1).replace('.0', '');
            el.textContent = currentText.includes('×')
                ? `${lbs} lb × ${currentText.split('×')[1].trim()}`
                : `${lbs} lb`;
        } else {
            el.textContent = currentText.includes('×')
                ? `${baseKg} kg × ${currentText.split('×')[1].trim()}`
                : `${baseKg} kg`;
        }
    });
}

// 4. TEMPORIZADOR DE DESCANSO + NOTIFICACIÓN EN VIVO EN EL TELÉFONO
let restDuration = 90;
let restRemaining = 90;
let restInterval = null;

function formatTime(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${m}:${s}`;
}

function updateTimerUI() {
    const formatted = formatTime(restRemaining);
    document.getElementById('phone-timer-display').textContent = formatted;
    const notifTitle = document.getElementById('notif-title');
    const notifSub = document.getElementById('notif-subtitle');

    if (restRemaining === 0) {
        notifTitle.textContent = '⏱️ ¡Descanso terminado!';
        notifSub.textContent = 'Sonido + doble vibración enviados';
    } else {
        notifTitle.textContent = `Descanso en curso: ${formatted}`;
        notifSub.textContent = restInterval ? 'Notificación persistente Android activa' : 'En pausa · Listo para iniciar';
    }
}

function setPhoneRestPreset(seconds) {
    restDuration = seconds;
    restRemaining = seconds;
    if (restInterval) {
        clearInterval(restInterval);
        restInterval = null;
        document.getElementById('phone-timer-toggle').textContent = '▶ Iniciar';
    }
    document.querySelectorAll('.rest-preset-btn').forEach(b => {
        const isSelected = b.textContent.trim() === `${seconds}s`;
        b.className = isSelected
            ? 'rest-preset-btn px-2 py-0.5 rounded-md text-[10px] font-bold accent-bg'
            : 'rest-preset-btn px-2 py-0.5 rounded-md text-[10px] font-bold bg-oled border border-borderSubtle text-mutedGray hover:text-white';
    });
    updateTimerUI();
}

function togglePhoneTimer() {
    const btn = document.getElementById('phone-timer-toggle');
    if (restInterval) {
        clearInterval(restInterval);
        restInterval = null;
        btn.textContent = '▶ Reanudar';
        updateTimerUI();
    } else {
        if (restRemaining <= 0) restRemaining = restDuration;
        btn.textContent = '⏸ Pausar';
        updateTimerUI();
        restInterval = setInterval(() => {
            restRemaining--;
            updateTimerUI();
            if (restRemaining <= 0) {
                clearInterval(restInterval);
                restInterval = null;
                btn.textContent = '▶ Iniciar';
            }
        }, 1000);
    }
}

function resetPhoneTimer() {
    if (restInterval) {
        clearInterval(restInterval);
        restInterval = null;
    }
    restRemaining = restDuration;
    document.getElementById('phone-timer-toggle').textContent = '▶ Iniciar';
    updateTimerUI();
}

function completeSetDemo() {
    resetPhoneTimer();
    togglePhoneTimer();
}

// 5. WIDGET GLANCE 1D / 1S / 1M EN EL TELÉFONO DEMO
function setGlanceMode(mode) {
    ['1D', '1S', '1M'].forEach(m => {
        const b = document.getElementById('glance-btn-' + m);
        b.className = m === mode
            ? 'px-2 py-0.5 rounded-md text-[10px] font-bold accent-bg'
            : 'px-2 py-0.5 rounded-md text-[10px] font-bold text-mutedGray';
    });
    const box = document.getElementById('glance-widget-preview');
    if (mode === '1D') {
        box.textContent = '✅ Hoy entrenado · Sesión Push completada';
    } else if (mode === '1S') {
        box.textContent = '🟢 L · 🟢 M · ⚫ X · 🟢 J · 🟢 V · 🟢 S · ⚫ D';
    } else {
        box.textContent = '📅 21 / 30 días entrenados este mes (70%)';
    }
}

// 6. RECLAMAR GYMCOINS EN DEMO
let demoCoins = 420;
function claimDemoCoin(btnEl, amount) {
    if (btnEl.dataset.claimed === 'true') return;
    btnEl.dataset.claimed = 'true';
    demoCoins += amount;
    document.getElementById('phone-coins-badge').textContent = `🪙 ${demoCoins}`;
    btnEl.classList.add('opacity-50');
    btnEl.querySelector('span:last-child').textContent = '✓ Reclamado';
}

// 7. CALCULADORA DE 1RM Y CONVERSOR KG / LB
let calcUnit = 'KG';
function setCalcUnit(unit) {
    const slider = document.getElementById('calc-weight-input');
    let currentVal = parseFloat(slider.value);

    if (unit === 'LB' && calcUnit === 'KG') {
        slider.min = 45;
        slider.max = 580;
        slider.step = 5;
        slider.value = Math.round(currentVal * 2.20462);
    } else if (unit === 'KG' && calcUnit === 'LB') {
        slider.min = 20;
        slider.max = 260;
        slider.step = 2.5;
        slider.value = (currentVal / 2.20462).toFixed(1);
    }
    calcUnit = unit;

    document.getElementById('calc-btn-kg').className = unit === 'KG'
        ? 'px-4 py-1.5 rounded-lg text-xs font-bold accent-bg transition-all'
        : 'px-4 py-1.5 rounded-lg text-xs font-bold text-mutedGray hover:text-white transition-all';
    document.getElementById('calc-btn-lb').className = unit === 'LB'
        ? 'px-4 py-1.5 rounded-lg text-xs font-bold accent-bg transition-all'
        : 'px-4 py-1.5 rounded-lg text-xs font-bold text-mutedGray hover:text-white transition-all';

    recalculate1RM();
}

function recalculate1RM() {
    const weight = parseFloat(document.getElementById('calc-weight-input').value);
    const reps = parseInt(document.getElementById('calc-reps-input').value, 10);
    const unitSuffix = calcUnit.toLowerCase();

    document.getElementById('calc-weight-label').textContent = `${weight} ${unitSuffix}`;
    document.getElementById('calc-reps-label').textContent = `${reps} ${reps === 1 ? 'rep' : 'reps'}`;

    const oneRm = reps === 1 ? weight : weight * (1 + reps / 30);
    const oneRmKg = calcUnit === 'KG' ? oneRm : oneRm / 2.20462;
    const oneRmLb = calcUnit === 'LB' ? oneRm : oneRm * 2.20462;

    document.getElementById('calc-1rm-primary').textContent = `${oneRm.toFixed(1)} ${unitSuffix}`;
    document.getElementById('calc-1rm-secondary').textContent = calcUnit === 'KG'
        ? `${oneRmLb.toFixed(1)} lb`
        : `${oneRmKg.toFixed(1)} kg`;

    document.getElementById('calc-pct-90').textContent = `${(oneRm * 0.9).toFixed(1)} ${unitSuffix}`;
    document.getElementById('calc-pct-80').textContent = `${(oneRm * 0.8).toFixed(1)} ${unitSuffix}`;
    document.getElementById('calc-pct-70').textContent = `${(oneRm * 0.7).toFixed(1)} ${unitSuffix}`;

    const rankNameEl = document.getElementById('calc-rank-name');
    const rankBadgeEl = document.getElementById('calc-rank-badge');
    if (oneRmKg >= 140) {
        rankNameEl.textContent = 'Élite · Nivel V';
        rankBadgeEl.textContent = '+250 🪙';
    } else if (oneRmKg >= 110) {
        rankNameEl.textContent = 'Avanzado · Nivel IV';
        rankBadgeEl.textContent = '+200 🪙';
    } else if (oneRmKg >= 85) {
        rankNameEl.textContent = 'Intermedio · Nivel III';
        rankBadgeEl.textContent = '+150 🪙';
    } else if (oneRmKg >= 60) {
        rankNameEl.textContent = 'Constante · Nivel II';
        rankBadgeEl.textContent = '+100 🪙';
    } else {
        rankNameEl.textContent = 'Iniciado · Nivel I';
        rankBadgeEl.textContent = '+50 🪙';
    }
}

// 8. MODAL DE DESCARGA
function openDownloadModal() {
    const modal = document.getElementById('download-modal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function closeDownloadModal() {
    const modal = document.getElementById('download-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

function triggerSimulatedApkDownload() {
    const btn = document.getElementById('modal-download-btn');
    const fb = document.getElementById('download-feedback');
    btn.textContent = '✓ FITPRO-v2.4-release.apk listo';
    fb.classList.remove('hidden');
}

document.getElementById('download-modal').addEventListener('click', function (e) {
    if (e.target === this) closeDownloadModal();
});

// 9. PLANES MENSUAL / ANUAL (FITPRO+)
let selectedBillingCycle = 'annual';
let selectedFounderPlan = false;

function setBillingCycle(cycle) {
    selectedBillingCycle = cycle;
    const btnMonthly = document.getElementById('billing-btn-monthly');
    const btnAnnual = document.getElementById('billing-btn-annual');
    const priceEl = document.getElementById('pro-price-amount');
    const periodEl = document.getElementById('pro-price-period');

    if (cycle === 'monthly') {
        btnMonthly.className = 'px-4 py-2 rounded-xl text-xs font-bold accent-bg transition-all';
        btnAnnual.className = 'px-4 py-2 rounded-xl text-xs font-bold text-mutedGray hover:text-white transition-all flex items-center gap-1.5';
        priceEl.textContent = '4,99 €';
        periodEl.textContent = '/ mes · Cancela cuando quieras';
    } else {
        btnAnnual.className = 'px-4 py-2 rounded-xl text-xs font-bold accent-bg transition-all flex items-center gap-1.5';
        btnMonthly.className = 'px-4 py-2 rounded-xl text-xs font-bold text-mutedGray hover:text-white transition-all';
        priceEl.textContent = '34,99 €';
        periodEl.textContent = '/ año (equivale a 2,91 €/mes)';
    }
}

function preselectFounderIntent() {
    selectedFounderPlan = true;
    const emailInput = document.getElementById('wl-email');
    if (emailInput) {
        setTimeout(() => emailInput.focus(), 400);
    }
}

// 10. LISTA DE ESPERA & ENVÍO REAL DE RESERVAS A h.lopez.soldado@gmail.com
const OWNER_EMAIL = 'h.lopez.soldado@gmail.com';
const WAITLIST_STORAGE_KEY = 'fitpro_waitlist_registration_v1';
let baseWaitlistCount = 348;

function initWaitlistState() {
    try {
        const saved = localStorage.getItem(WAITLIST_STORAGE_KEY);
        if (saved) {
            const data = JSON.parse(saved);
            showWaitlistConfirmation(data.email, data.code);
            document.getElementById('waitlist-counter').textContent = String(baseWaitlistCount + 1);
            document.getElementById('tester-slots-left').textContent = '11 plazas abiertas';
        }
    } catch (_) {}
}

async function handleWaitlistSubmit(e) {
    e.preventDefault();
    const formEl = document.getElementById('waitlist-form');
    const submitBtn = formEl.querySelector('button[type="submit"]');
    const emailEl = document.getElementById('wl-email');
    const goalEl = document.getElementById('wl-goal');
    const testerEl = document.getElementById('wl-tester');
    const errorEl = document.getElementById('wl-error-msg');

    const email = emailEl.value.trim();
    if (!email || !email.includes('@') || !email.includes('.')) {
        errorEl.textContent = 'Introduce un correo electrónico válido para enviarte la invitación.';
        errorEl.classList.remove('hidden');
        return;
    }
    errorEl.classList.add('hidden');

    const randomDigits = Math.floor(1000 + Math.random() * 9000);
    const founderCode = `FP-FOUNDER-${randomDigits}`;
    const planLabel = selectedFounderPlan
        ? `Pase Fundador FITPRO+ (${selectedBillingCycle === 'annual' ? 'Anual 34,99 €' : 'Mensual 4,99 €'})`
        : 'Lista VIP / Acceso Anticipado';

    const originalBtnText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Enviando reserva...';

    try {
        const response = await fetch(`https://formsubmit.co/ajax/${OWNER_EMAIL}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify({
                _subject: `Nueva reserva FITPRO: ${email}`,
                _replyto: email,
                Correo_Atleta: email,
                Objetivo: goalEl.value,
                Plan_Interes: planLabel,
                Quiere_Tester_Google_Play: testerEl.checked ? 'Sí (añadir a prueba cerrada)' : 'No',
                Codigo_Fundador_Asignado: founderCode
            })
        });

        if (!response.ok) {
            throw new Error('Error al enviar la solicitud');
        }

        const payload = {
            email: email,
            goal: goalEl.value,
            plan: planLabel,
            wantsGooglePlayTest: testerEl.checked,
            code: founderCode,
            timestamp: Date.now()
        };

        try {
            localStorage.setItem(WAITLIST_STORAGE_KEY, JSON.stringify(payload));
        } catch (_) {}

        document.getElementById('waitlist-counter').textContent = String(baseWaitlistCount + 1);
        if (testerEl.checked) {
            document.getElementById('tester-slots-left').textContent = '11 plazas abiertas';
        }
        showWaitlistConfirmation(email, founderCode);
    } catch (err) {
        errorEl.textContent = 'No se pudo enviar la reserva ahora mismo. Revisa tu conexión e inténtalo de nuevo.';
        errorEl.classList.remove('hidden');
        submitBtn.disabled = false;
        submitBtn.textContent = originalBtnText;
    }
}

function showWaitlistConfirmation(email, code) {
    document.getElementById('waitlist-form').classList.add('hidden');
    const card = document.getElementById('waitlist-success-card');
    card.classList.remove('hidden');
    document.getElementById('wl-confirmed-email').textContent = email;
    document.getElementById('wl-founder-code').textContent = code;
}

function copyFounderCode() {
    const codeText = document.getElementById('wl-founder-code').textContent;
    navigator.clipboard.writeText(codeText).catch(() => {
        const tempInput = document.createElement('input');
        tempInput.value = codeText;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
    });

    const btn = document.getElementById('wl-copy-btn');
    btn.textContent = '✓ Código copiado al portapapeles';
    setTimeout(() => {
        btn.textContent = 'Copiar código de fundador';
    }, 2200);
}

// 11. MODAL POLÍTICA DE PRIVACIDAD
function openPrivacyModal() {
    const modal = document.getElementById('privacy-modal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function closePrivacyModal() {
    const modal = document.getElementById('privacy-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

document.getElementById('privacy-modal').addEventListener('click', function (e) {
    if (e.target === this) closePrivacyModal();
});

// Inicializar valores de calculadora y estado de lista de espera
recalculate1RM();
initWaitlistState();
