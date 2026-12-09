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

// 8. MODAL DE ACCESO EN GOOGLE PLAY
function openPlayStoreModal() {
    const modal = document.getElementById('playstore-modal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function closePlayStoreModal() {
    const modal = document.getElementById('playstore-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

function goToTesterSignup() {
    closePlayStoreModal();
    const waitlistSection = document.getElementById('waitlist');
    if (waitlistSection) {
        waitlistSection.scrollIntoView({ behavior: 'smooth' });
        setTimeout(() => {
            const emailInput = document.getElementById('wl-email');
            if (emailInput) emailInput.focus();
        }, 500);
    }
}

document.getElementById('playstore-modal').addEventListener('click', function (e) {
    if (e.target === this) closePlayStoreModal();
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
            const counterEl = document.getElementById('waitlist-counter');
            counterEl.dataset.target = String(baseWaitlistCount + 1);
            counterEl.textContent = String(baseWaitlistCount + 1);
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

// =====================================================================
// 12. MAPA ANATÓMICO INTERACTIVO DE RANGOS MUSCULARES (FITPRO)
// =====================================================================
const FITPRO_RANKS = [
    {
        name: 'Iniciado',
        short: 'INICIADO',
        level: 'NIVEL I',
        color: '#71717A',
        textColor: '#FFFFFF',
        bonus: '+50 🪙',
        caption: 'Primeras sesiones registradas · Construyendo base técnica.'
    },
    {
        name: 'Constante',
        short: 'CONSTANTE',
        level: 'NIVEL II',
        color: '#22C55E',
        textColor: '#000000',
        bonus: '+100 🪙',
        caption: 'Adherencia semanal consolidada · Músculos activados.'
    },
    {
        name: 'Intermedio',
        short: 'INTERMEDIO',
        level: 'NIVEL III',
        color: '#06B6D4',
        textColor: '#000000',
        bonus: '+150 🪙',
        caption: 'Sobrecarga progresiva estable en torso y pierna.'
    },
    {
        name: 'Avanzado',
        short: 'AVANZADO',
        level: 'NIVEL IV',
        color: '#F59E0B',
        textColor: '#000000',
        bonus: '+200 🪙',
        caption: 'Pecho y Tríceps en Élite · Hombros y Cuádriceps en Avanzado.'
    },
    {
        name: 'Élite',
        short: 'ÉLITE',
        level: 'NIVEL V',
        color: '#EF4444',
        textColor: '#FFFFFF',
        bonus: '+250 🪙',
        caption: 'Físico completo en rango Élite · Máxima simetría y fuerza.'
    }
];

// Distribución realista de rangos por músculo para cada nivel global (0..4)
const MUSCLE_PROFILES_BY_RANK = [
    { pecho: 0, espalda: 0, hombros: 0, biceps: 0, triceps: 0, abdomen: 0, cuadriceps: 0, isquios: 0, gluteos: 0, gemelos: 0 },
    { pecho: 1, espalda: 1, hombros: 1, biceps: 1, triceps: 1, abdomen: 1, cuadriceps: 1, isquios: 0, gluteos: 1, gemelos: 0 },
    { pecho: 2, espalda: 2, hombros: 2, biceps: 2, triceps: 2, abdomen: 1, cuadriceps: 2, isquios: 1, gluteos: 2, gemelos: 1 },
    { pecho: 4, espalda: 2, hombros: 3, biceps: 2, triceps: 4, abdomen: 1, cuadriceps: 3, isquios: 2, gluteos: 3, gemelos: 1 },
    { pecho: 4, espalda: 4, hombros: 4, biceps: 4, triceps: 4, abdomen: 4, cuadriceps: 4, isquios: 4, gluteos: 4, gemelos: 4 }
];

const MUSCLE_METADATA = {
    pecho: { label: 'Pecho (Pectoral)', pr: 'Press Banca 120 kg', targetSets: 80 },
    espalda: { label: 'Espalda y Dorsales', pr: 'Dominadas Lastradas +35 kg', targetSets: 75 },
    hombros: { label: 'Hombros (Deltoides)', pr: 'Press Militar 78 kg', targetSets: 65 },
    biceps: { label: 'Bíceps Braquial', pr: 'Curl Barra Z 52 kg', targetSets: 50 },
    triceps: { label: 'Tríceps Braquial', pr: 'Fondos Lastrados +45 kg', targetSets: 55 },
    abdomen: { label: 'Core y Abdomen', pr: 'Rueda Abdominal 20 reps', targetSets: 45 },
    cuadriceps: { label: 'Cuádriceps', pr: 'Sentadilla Libre 165 kg', targetSets: 80 },
    isquios: { label: 'Isquiotibiales', pr: 'Peso Muerto Rumano 150 kg', targetSets: 60 },
    gluteos: { label: 'Glúteos', pr: 'Hip Thrust 190 kg', targetSets: 60 },
    gemelos: { label: 'Gemelos (Gastrocnemio)', pr: 'Elevación Talones 110 kg', targetSets: 45 }
};

let currentGlobalRankIdx = 3;
let selectedMuscleKey = 'pecho';

function setAnatomyRank(rankIdx) {
    currentGlobalRankIdx = rankIdx;
    const rankObj = FITPRO_RANKS[rankIdx];
    const profile = MUSCLE_PROFILES_BY_RANK[rankIdx];

    // Actualizar botones de rango en la sección principal
    document.querySelectorAll('.anatomy-rank-btn').forEach(btn => {
        const idx = parseInt(btn.dataset.rankIdx, 10);
        if (idx === rankIdx) {
            btn.style.backgroundColor = rankObj.color;
            btn.style.color = rankObj.textColor;
        } else {
            btn.style.backgroundColor = 'transparent';
            btn.style.color = '#9CA3AF';
        }
    });

    // Actualizar botones de rango dentro del teléfono
    document.querySelectorAll('.phone-rank-dot').forEach((dot, idx) => {
        dot.classList.toggle('ring-2', idx === rankIdx);
        dot.classList.toggle('ring-white', idx === rankIdx);
    });

    // Actualizar textos y aura del mapa anatómico
    const aura = document.getElementById('anatomy-aura-glow');
    const statusDot = document.getElementById('anatomy-status-dot');
    const globalLabel = document.getElementById('anatomy-global-rank-label');
    if (aura) aura.style.backgroundColor = rankObj.color;
    if (statusDot) statusDot.style.backgroundColor = rankObj.color;
    if (globalLabel) globalLabel.textContent = `RANGO GLOBAL: ${rankObj.short} · ${rankObj.level}`;

    const phonePill = document.getElementById('phone-rank-pill');
    const phoneCaption = document.getElementById('phone-anatomy-caption');
    if (phonePill) {
        phonePill.textContent = rankObj.short;
        phonePill.style.backgroundColor = rankObj.color;
        phonePill.style.color = rankObj.textColor;
    }
    if (phoneCaption) {
        phoneCaption.textContent = rankObj.caption;
    }

    // Colorear cada músculo tanto en el SVG grande (frontal/posterior) como en el mini-SVG del teléfono
    document.querySelectorAll('.muscle-region, .phone-muscle-part').forEach(pathEl => {
        const mKey = pathEl.dataset.muscle;
        const mRankIdx = profile[mKey] !== undefined ? profile[mKey] : rankIdx;
        const mRankColor = FITPRO_RANKS[mRankIdx].color;
        pathEl.setAttribute('fill', mRankColor);
    });

    selectMuscleDetail(selectedMuscleKey);
}

function selectMuscleDetail(muscleKey) {
    selectedMuscleKey = muscleKey;
    const meta = MUSCLE_METADATA[muscleKey] || MUSCLE_METADATA.pecho;
    const profile = MUSCLE_PROFILES_BY_RANK[currentGlobalRankIdx];
    const mRankIdx = profile[muscleKey] !== undefined ? profile[muscleKey] : currentGlobalRankIdx;
    const mRank = FITPRO_RANKS[mRankIdx];

    // Resaltar músculo seleccionado en SVG
    document.querySelectorAll('.muscle-region').forEach(el => {
        el.classList.toggle('is-selected', el.dataset.muscle === muscleKey);
    });

    // Resaltar chip selector
    document.querySelectorAll('.m-chip').forEach(btn => {
        const active = btn.dataset.mbtn === muscleKey;
        btn.className = active
            ? 'm-chip px-3 py-2 rounded-xl bg-oled border border-white text-xs font-bold text-white transition-all'
            : 'm-chip px-3 py-2 rounded-xl bg-oled border border-borderSubtle text-xs font-semibold text-mutedGray hover:text-white transition-all';
    });

    // Calcular series simuladas acordes al rango
    const ratioByLevel = [0.22, 0.45, 0.68, 0.86, 1.0];
    const currentSets = Math.round(meta.targetSets * ratioByLevel[mRankIdx]);
    const pct = Math.min(100, Math.round((currentSets / meta.targetSets) * 100));

    document.getElementById('muscle-detail-name').textContent = meta.label;
    const badge = document.getElementById('muscle-detail-badge');
    badge.textContent = `${mRank.short} · ${mRank.level}`;
    badge.style.backgroundColor = mRank.color;
    badge.style.color = mRank.textColor;

    document.getElementById('muscle-detail-sets').textContent = `${currentSets} / ${meta.targetSets} series`;
    const bar = document.getElementById('muscle-detail-bar');
    bar.style.width = `${pct}%`;
    bar.style.backgroundColor = mRank.color;

    document.getElementById('muscle-detail-pr').textContent = `PR Principal: ${meta.pr}`;
    document.getElementById('muscle-detail-bonus').textContent = mRank.bonus;
}

// =====================================================================
// 13. MOTOR DE ANIMACIONES ESTILO SYMMETRY (SCROLL, 3D TILT, SPOTLIGHT)
// =====================================================================
function initSymmetryAnimations() {
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');

                const counter = entry.target.querySelector('.count-up');
                if (counter && !counter.dataset.counted) {
                    counter.dataset.counted = 'true';
                    animateCounter(counter, parseInt(counter.dataset.target || '348', 10));
                }
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.reveal-up').forEach(el => revealObserver.observe(el));

    document.querySelectorAll('.spotlight-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = ((y - centerY) / centerY) * -2.5;
            const rotateY = ((x - centerX) / centerX) * 2.5;
            card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-2px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
        });
    });

    const phoneWrapper = document.getElementById('hero-phone-wrapper');
    if (phoneWrapper) {
        phoneWrapper.addEventListener('mousemove', (e) => {
            const rect = phoneWrapper.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            phoneWrapper.style.transform = `perspective(1100px) rotateY(${(x * 8).toFixed(2)}deg) rotateX(${(-y * 8).toFixed(2)}deg)`;
        });

        phoneWrapper.addEventListener('mouseleave', () => {
            phoneWrapper.style.transform = 'perspective(1100px) rotateY(0deg) rotateX(0deg)';
        });
    }

    const progressBar = document.getElementById('scroll-progress');
    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
        if (progressBar) progressBar.style.width = `${pct}%`;
    }, { passive: true });
}

function animateCounter(el, target) {
    const duration = 1200;
    const startTime = performance.now();
    const startVal = Math.max(0, target - 65);

    function step(now) {
        const progress = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(startVal + (target - startVal) * eased);
        if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
}

// Inicializar calculadora, mapa anatómico, lista de espera y animaciones
recalculate1RM();
setAnatomyRank(3);
initWaitlistState();
initSymmetryAnimations();
