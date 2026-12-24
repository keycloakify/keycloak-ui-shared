/* eslint-disable */

/**
 * Default translations of SessionExpiredPage.tsx.
 *
 * You do not need to edit this file to customize a text, you can define its key in your
 * messages_xx_override.properties:
 *
 * sessionExpiredPageTitle=Your session has expired
 * sessionExpiredPageMessage=You have been signed out due to inactivity.
 * sessionExpiredPageSignInAgain=Sign in again
 */
type Translations = {
    title: string;
    message: string;
    signInAgain: string;
};

const translationsByLanguageTag: Record<string, Translations> = {
    ar: {
        title: "انتهت صلاحية جلستك",
        message: "تم تسجيل خروجك بسبب عدم النشاط. سجّل الدخول مرة أخرى للمتابعة من حيث توقفت.",
        signInAgain: "تسجيل الدخول مرة أخرى"
    },
    az: {
        title: "Sessiyanızın vaxtı bitdi",
        message:
            "Fəaliyyətsizlik səbəbindən hesabınızdan çıxış edildi. Qaldığınız yerdən davam etmək üçün yenidən daxil olun.",
        signInAgain: "Yenidən daxil ol"
    },
    ca: {
        title: "La sessió ha caducat",
        message:
            "La sessió s'ha tancat per inactivitat. Torneu a iniciar la sessió per continuar on ho havíeu deixat.",
        signInAgain: "Torna a iniciar la sessió"
    },
    cs: {
        title: "Platnost vaší relace vypršela",
        message:
            "Byli jste odhlášeni kvůli nečinnosti. Přihlaste se znovu a pokračujte tam, kde jste skončili.",
        signInAgain: "Znovu se přihlásit"
    },
    da: {
        title: "Din session er udløbet",
        message:
            "Du er blevet logget ud på grund af inaktivitet. Log ind igen for at fortsætte, hvor du slap.",
        signInAgain: "Log ind igen"
    },
    de: {
        title: "Ihre Sitzung ist abgelaufen",
        message:
            "Sie wurden wegen Inaktivität abgemeldet. Melden Sie sich erneut an, um dort weiterzumachen, wo Sie aufgehört haben.",
        signInAgain: "Erneut anmelden"
    },
    el: {
        title: "Η συνεδρία σας έληξε",
        message:
            "Αποσυνδεθήκατε λόγω αδράνειας. Συνδεθείτε ξανά για να συνεχίσετε από εκεί που σταματήσατε.",
        signInAgain: "Σύνδεση ξανά"
    },
    en: {
        title: "Your session has expired",
        message:
            "You have been signed out due to inactivity. Sign in again to pick up where you left off.",
        signInAgain: "Sign in again"
    },
    es: {
        title: "Su sesión ha caducado",
        message:
            "La sesión se ha cerrado por inactividad. Vuelva a iniciar sesión para continuar donde lo dejó.",
        signInAgain: "Volver a iniciar sesión"
    },
    eu: {
        title: "Zure saioa iraungi da",
        message:
            "Saioa itxi egin da jarduerarik ezagatik. Hasi saioa berriro utzi zenuen lekutik jarraitzeko.",
        signInAgain: "Hasi saioa berriro"
    },
    fa: {
        title: "نشست شما منقضی شده است",
        message:
            "به دلیل عدم فعالیت از حساب خود خارج شدید. برای ادامه از همان جایی که بودید، دوباره وارد شوید.",
        signInAgain: "ورود دوباره"
    },
    fi: {
        title: "Istuntosi on vanhentunut",
        message:
            "Sinut kirjattiin ulos, koska et ollut aktiivinen. Kirjaudu uudelleen sisään jatkaaksesi siitä, mihin jäit.",
        signInAgain: "Kirjaudu uudelleen"
    },
    fr: {
        title: "Votre session a expiré",
        message:
            "Votre session a été fermée pour inactivité. Reconnectez-vous pour reprendre là où vous en étiez.",
        signInAgain: "Se reconnecter"
    },
    hr: {
        title: "Vaša sesija je istekla",
        message:
            "Odjavljeni ste zbog neaktivnosti. Ponovno se prijavite kako biste nastavili tamo gdje ste stali.",
        signInAgain: "Ponovna prijava"
    },
    hu: {
        title: "A munkamenete lejárt",
        message:
            "Inaktivitás miatt kijelentkeztettük. Jelentkezzen be újra, hogy onnan folytathassa, ahol abbahagyta.",
        signInAgain: "Újbóli bejelentkezés"
    },
    hy: {
        title: "Ձեր սեսիայի ժամկետը լրացել է",
        message:
            "Դուք դուրս եք եկել համակարգից անգործության պատճառով։ Կրկին մուտք գործեք՝ շարունակելու այնտեղից, որտեղ կանգ էիք առել։",
        signInAgain: "Կրկին մուտք գործել"
    },
    id: {
        title: "Sesi Anda telah berakhir",
        message:
            "Anda telah dikeluarkan karena tidak ada aktivitas. Masuk lagi untuk melanjutkan dari posisi terakhir Anda.",
        signInAgain: "Masuk lagi"
    },
    it: {
        title: "La tua sessione è scaduta",
        message:
            "La sessione è stata chiusa per inattività. Accedi di nuovo per riprendere da dove avevi interrotto.",
        signInAgain: "Accedi di nuovo"
    },
    ja: {
        title: "セッションの有効期限が切れました",
        message:
            "操作がなかったため、サインアウトされました。もう一度サインインすると、中断したところから再開できます。",
        signInAgain: "もう一度サインイン"
    },
    ka: {
        title: "თქვენი სესიის ვადა ამოიწურა",
        message:
            "უმოქმედობის გამო სისტემიდან გახვედით. შედით თავიდან, რომ გააგრძელოთ იქიდან, სადაც შეჩერდით.",
        signInAgain: "თავიდან შესვლა"
    },
    kk: {
        title: "Сеансыңыздың мерзімі аяқталды",
        message:
            "Әрекетсіздікке байланысты жүйеден шығарылдыңыз. Тоқтаған жеріңізден жалғастыру үшін қайта кіріңіз.",
        signInAgain: "Қайта кіру"
    },
    ko: {
        title: "세션이 만료되었습니다",
        message: "활동이 없어 로그아웃되었습니다. 중단한 지점부터 계속하려면 다시 로그인하세요.",
        signInAgain: "다시 로그인"
    },
    ky: {
        title: "Сеансыңыздын мөөнөтү бүттү",
        message:
            "Аракетсиздиктен улам системадан чыгарылдыңыз. Токтогон жериңизден улантуу үчүн кайра кириңиз.",
        signInAgain: "Кайра кирүү"
    },
    lt: {
        title: "Jūsų sesija baigėsi",
        message:
            "Buvote atjungti dėl neveiklumo. Prisijunkite iš naujo, kad galėtumėte tęsti nuo ten, kur baigėte.",
        signInAgain: "Prisijungti iš naujo"
    },
    lv: {
        title: "Jūsu sesija ir beigusies",
        message:
            "Sesija tika pārtraukta neaktivitātes dēļ. Pierakstieties vēlreiz, lai turpinātu no vietas, kur pārtraucāt.",
        signInAgain: "Pierakstīties vēlreiz"
    },
    nl: {
        title: "Uw sessie is verlopen",
        message:
            "U bent afgemeld wegens inactiviteit. Meld u opnieuw aan om verder te gaan waar u gebleven was.",
        signInAgain: "Opnieuw aanmelden"
    },
    no: {
        title: "Økten din er utløpt",
        message:
            "Du ble logget ut på grunn av inaktivitet. Logg inn igjen for å fortsette der du slapp.",
        signInAgain: "Logg inn igjen"
    },
    pl: {
        title: "Twoja sesja wygasła",
        message:
            "Nastąpiło wylogowanie z powodu braku aktywności. Zaloguj się ponownie, aby kontynuować od miejsca przerwania pracy.",
        signInAgain: "Zaloguj się ponownie"
    },
    pt: {
        title: "A sua sessão expirou",
        message:
            "A sessão foi terminada por inatividade. Inicie sessão novamente para continuar de onde parou.",
        signInAgain: "Iniciar sessão novamente"
    },
    "pt-BR": {
        title: "Sua sessão expirou",
        message:
            "Sua sessão foi encerrada por inatividade. Entre novamente para continuar de onde parou.",
        signInAgain: "Entrar novamente"
    },
    ro: {
        title: "Sesiunea ta a expirat",
        message:
            "Ai fost deconectat din cauza inactivității. Conectează-te din nou pentru a continua de unde ai rămas.",
        signInAgain: "Conectează-te din nou"
    },
    ru: {
        title: "Срок действия сеанса истёк",
        message:
            "Выполнен выход из-за отсутствия активности. Войдите снова, чтобы продолжить с того места, где вы остановились.",
        signInAgain: "Войти снова"
    },
    sk: {
        title: "Platnosť vašej relácie vypršala",
        message:
            "Boli ste odhlásení pre nečinnosť. Prihláste sa znova a pokračujte tam, kde ste skončili.",
        signInAgain: "Znova sa prihlásiť"
    },
    sl: {
        title: "Vaša seja je potekla",
        message:
            "Zaradi neaktivnosti ste bili odjavljeni. Prijavite se znova in nadaljujte, kjer ste končali.",
        signInAgain: "Ponovna prijava"
    },
    sv: {
        title: "Din session har gått ut",
        message:
            "Du har loggats ut på grund av inaktivitet. Logga in igen för att fortsätta där du slutade.",
        signInAgain: "Logga in igen"
    },
    th: {
        title: "เซสชันของคุณหมดอายุแล้ว",
        message:
            "คุณถูกลงชื่อออกเนื่องจากไม่มีการใช้งาน ลงชื่อเข้าใช้อีกครั้งเพื่อทำงานต่อจากที่ค้างไว้",
        signInAgain: "ลงชื่อเข้าใช้อีกครั้ง"
    },
    tr: {
        title: "Oturumunuzun süresi doldu",
        message:
            "İşlem yapılmadığı için oturumunuz kapatıldı. Kaldığınız yerden devam etmek için yeniden oturum açın.",
        signInAgain: "Yeniden oturum aç"
    },
    uk: {
        title: "Термін дії сеансу закінчився",
        message:
            "Виконано вихід через неактивність. Увійдіть знову, щоб продовжити з того місця, де ви зупинилися.",
        signInAgain: "Увійти знову"
    },
    vi: {
        title: "Phiên của bạn đã hết hạn",
        message:
            "Bạn đã bị đăng xuất do không hoạt động. Hãy đăng nhập lại để tiếp tục công việc đang dở.",
        signInAgain: "Đăng nhập lại"
    },
    "zh-Hans": {
        title: "您的会话已过期",
        message: "由于长时间未操作，您已被登出。请重新登入，从上次中断的地方继续。",
        signInAgain: "重新登入"
    },
    "zh-Hant": {
        title: "您的工作階段已過期",
        message: "由於長時間未操作，您已被登出。請重新登入，從上次中斷的地方繼續。",
        signInAgain: "重新登入"
    }
};

export function getTranslations(params: { language: string }): Translations {
    const { language } = params;

    // Example: "pt-BR" -> "pt-BR", "fr-CA" -> "fr", "xx" -> "en"
    return (
        translationsByLanguageTag[language] ??
        translationsByLanguageTag[language.split("-")[0]] ??
        translationsByLanguageTag["en"]
    );
}
