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


/* LOGIN FORM */

loginForm.addEventListener("submit", event => {
    event.preventDefault();

    /*
      This page is a frontend prototype.
      No credentials are verified here.
      Connect this form to a secure backend for real login.
    */

    const roleName = selectedRole === "admin"
        ? translations[currentLanguage].adminSelected
        : translations[currentLanguage].receptionSelected;

    message.textContent = currentLanguage === "ar"
        ? `تم اختيار حساب ${roleName}. يجب ربط النظام بخادم آمن للتحقق من بيانات الدخول.`
        : `${roleName} selected. Connect a secure backend to verify your login credentials.`;

    message.classList.add("visible");
});

function hideMessage() {
    message.classList.remove("visible");
    message.textContent = "";
}


/* INITIALIZE */

changeLanguage("en");