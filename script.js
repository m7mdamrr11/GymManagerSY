const translations = {
    en: {
        eyebrow: "YOUR FITNESS. YOUR BUSINESS.",
        headline: 'TRAIN HARD.<br><span>MANAGE SMART.</span>',
        description: "One powerful platform to manage your gym, track memberships, and build a stronger community.",
        smart: "SMART",
        gymManagement: "Gym Management",
        powerful: "POWERFUL",
        businessInsights: "Business Insights",
        brandFooter: "BUILT FOR PERFORMANCE",

        systemStatus: "SECURE LOGIN",
        portal: "GYM MANAGEMENT SYSTEM",
        welcome: 'Welcome back<span>.</span>',
        subtitle: "Select your account type to continue.",

        accountType: "SELECT ACCOUNT TYPE",
        admin: "Administrator",
        adminDesc: "Full system access",
        reception: "Reception",
        receptionDesc: "Members and subscriptions",

        emailLabel: "EMAIL ADDRESS",
        passwordLabel: "PASSWORD",
        forgotPassword: "Forgot password?",
        remember: "Remember me",
        private: "Private & Secure",
        loginButton: "Sign In to Dashboard",

        authorized: "AUTHORIZED PERSONNEL ONLY",
        securityTitle: "Your workspace is protected.",
        securityDescription: "Never share your login credentials.",
        version: "VERSION 1.0",

        emailPlaceholder: "Enter your email",
        passwordPlaceholder: "Enter your password",

        adminSelected: "Administrator",
        receptionSelected: "Reception",

        languageButton: "العربية"
    },

    ar: {
        eyebrow: "لياقتك البدنية. نجاح أعمالك.",
        headline: 'تدرّب بقوة.<br><span>أدِر بذكاء.</span>',
        description: "منصة متكاملة لإدارة الجيم ومتابعة الاشتراكات وبناء مجتمع رياضي أقوى.",
        smart: "ذكي",
        gymManagement: "إدارة الجيم",
        powerful: "متطور",
        businessInsights: "تقارير الأعمال",
        brandFooter: "صُمم لتحقيق الأداء",

        systemStatus: "تسجيل دخول آمن",
        portal: "نظام إدارة الجيم",
        welcome: 'أهلاً بعودتك<span>.</span>',
        subtitle: "اختر نوع الحساب للمتابعة.",

        accountType: "اختر نوع الحساب",
        admin: "مدير النظام",
        adminDesc: "صلاحيات إدارة النظام",
        reception: "موظف الاستقبال",
        receptionDesc: "الأعضاء والاشتراكات",

        emailLabel: "البريد الإلكتروني",
        passwordLabel: "كلمة المرور",
        forgotPassword: "نسيت كلمة المرور؟",
        remember: "تذكرني",
        private: "آمن ومحمي",
        loginButton: "تسجيل الدخول للنظام",

        authorized: "للموظفين المصرح لهم فقط",
        securityTitle: "بياناتك محمية.",
        securityDescription: "لا تشارك بيانات تسجيل الدخول مع أي شخص.",
        version: "الإصدار 1.0",

        emailPlaceholder: "أدخل البريد الإلكتروني",
        passwordPlaceholder: "أدخل كلمة المرور",

        adminSelected: "مدير النظام",
        receptionSelected: "موظف الاستقبال",

        languageButton: "English"
    }
};

let currentLanguage = "en";
let selectedRole = "admin";

const languageBtn = document.getElementById("languageBtn");
const accountRole = document.getElementById("accountRole");
const loginForm = document.getElementById("loginForm");
const message = document.getElementById("message");

function changeLanguage(language) {
    currentLanguage = language;

    const dictionary = translations[language];

    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";

    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.dataset.i18n;

        if (dictionary[key] !== undefined) {
            element.innerHTML = dictionary[key];
        }
    });

    document.getElementById("email").placeholder =
        dictionary.emailPlaceholder;

    document.getElementById("password").placeholder =
        dictionary.passwordPlaceholder;

    languageBtn.textContent = dictionary.languageButton;

    updateRoleSelection();
    hideMessage();
}

languageBtn.addEventListener("click", () => {
    const nextLanguage = currentLanguage === "en" ? "ar" : "en";
    changeLanguage(nextLanguage);
});


/* ACCOUNT TYPE */

const roleCards = document.querySelectorAll(".role-card");

roleCards.forEach(card => {
    card.addEventListener("click", () => {
        selectedRole = card.dataset.role;
        accountRole.value = selectedRole;

        updateRoleSelection();
        hideMessage();
    });
});

function updateRoleSelection() {
    roleCards.forEach(card => {
        const isSelected = card.dataset.role === selectedRole;

        card.classList.toggle("active", isSelected);
        card.setAttribute("aria-pressed", String(isSelected));
    });
}


/* SUPABASE */

const SUPABASE_URL = "https://qqvyqyxfrdbbpsoykrqy.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFxdnlxeXhmcmRiYnBzb3lrcnF5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY0OTI5MDcsImV4cCI6MjExMjA2ODkwN30.HyGAhSJMKYwTEh6dbchcFqKG0ZLjPJIINaLqjSbuZHY";

/* اسم ملف لوحة التحكم (ملف النظام الكبير) اللي بيتفتح بعد تسجيل الدخول */
const APP_URL = "app.html";

const sbReady = new Promise((resolve, reject) => {
    const make = () => resolve(window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY));

    if (window.supabase) return make();

    const tag = document.createElement("script");
    tag.src = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2";
    tag.onload = make;
    tag.onerror = () => reject(new Error("supabase-js failed to load"));
    document.head.appendChild(tag);
});

const uiText = {
    en: {
        fill: "Enter your email and password.",
        checking: "Signing in...",
        invalid: "Invalid email or password.",
        mismatch: "Account type does not match your permissions.",
        ok: "Signed in. Redirecting...",
        server: "Could not reach the server. Try again.",
        wait: s => `Too many attempts. Try again in ${s}s.`
    },
    ar: {
        fill: "اكتب البريد الإلكتروني وكلمة المرور.",
        checking: "جاري تسجيل الدخول...",
        invalid: "البريد الإلكتروني أو كلمة المرور غير صحيحة.",
        mismatch: "نوع الحساب لا يطابق صلاحياتك.",
        ok: "تم تسجيل الدخول. جاري التحويل...",
        server: "تعذر الاتصال بالسيرفر. حاول مرة أخرى.",
        wait: s => `محاولات كثيرة خاطئة. جرّب بعد ${s} ثانية.`
    }
};

function showMessage(text) {
    message.textContent = text;
    message.classList.add("visible");
}

async function getProfile(sb, id) {
    const { data } = await sb
        .from("staff_profiles")
        .select("role, is_active")
        .eq("id", id)
        .maybeSingle();

    return data;
}

/* لو النظام لسه متعملش له إعداد أولي، أو فيه جلسة شغالة: حوّل للوحة التحكم */
sbReady.then(async sb => {
    const { data: info } = await sb.rpc("app_public_info");

    if (info && info.needs_setup) {
        window.location.href = APP_URL;
        return;
    }

    const { data: { session } } = await sb.auth.getSession();

    if (session) {
        const profile = await getProfile(sb, session.user.id);

        if (profile && profile.is_active) {
            window.location.href = APP_URL;
        }
    }
}).catch(() => {});


/* LOGIN FORM */

let failedAttempts = 0;
let lockedUntil = 0;

loginForm.addEventListener("submit", async event => {
    event.preventDefault();

    const text = uiText[currentLanguage];
    const email = document.getElementById("email").value.trim().toLowerCase();
    const password = document.getElementById("password").value;
    const button = loginForm.querySelector('[type="submit"]');

    const wait = Math.ceil((lockedUntil - Date.now()) / 1000);

    if (wait > 0) {
        showMessage(text.wait(wait));
        return;
    }

    if (!email || !password) {
        showMessage(text.fill);
        return;
    }

    const fail = msg => {
        if (++failedAttempts >= 5) {
            failedAttempts = 0;
            lockedUntil = Date.now() + 30000;
        }

        showMessage(msg);
    };

    if (button) button.disabled = true;
    showMessage(text.checking);

    try {
        const sb = await sbReady;

        const { data, error } = await sb.auth.signInWithPassword({ email, password });

        if (error) {
            fail(text.invalid);
            return;
        }

        const profile = await getProfile(sb, data.user.id);

        if (!profile || !profile.is_active || profile.role !== selectedRole) {
            await sb.auth.signOut();
            fail(text.mismatch);
            return;
        }

        failedAttempts = 0;
        showMessage(text.ok);
        window.location.href = APP_URL;
    } catch (err) {
        showMessage(text.server);
    } finally {
        if (button) button.disabled = false;
    }
});

function hideMessage() {
    message.classList.remove("visible");
    message.textContent = "";
}


/* INITIALIZE */

changeLanguage("en");