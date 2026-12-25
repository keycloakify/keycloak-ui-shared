/* eslint-disable */

/**
 * Default translations of SessionExpirationWarningOverlay.tsx.
 *
 * They are local to the component because the messages_xx.properties files come from Keycloak.
 * The component passes them to `t()` as default values, so you do not need to edit this file to
 * customize a text, you can define its key in your messages_xx_override.properties, for example:
 *
 * sessionExpirationWarningTitle=Are you still there?
 * sessionExpirationWarningMessage=You will be signed out automatically due to inactivity.
 * sessionExpirationWarningTimeLeft=Time left: {{duration}}
 * sessionExpirationWarningStaySignedIn=Move your mouse or press any key to stay signed in.
 */
type Translations = {
    title: string;
    message: string;
    /**
     * {{duration}} is, for example: "32 seconds".
     * Keep it next to a colon rather than inside a sentence so it does not need to be declined.
     */
    timeLeft: string;
    staySignedIn: string;
};

const FALLBACK_LANGUAGE_TAG = "en";

/** There is an entry for each language supported by the Account or the Admin UI. */
const translationsByLanguageTag: Record<string, Translations> = {
    ar: {
        title: "هل ما زلت هنا؟",
        message: "حفاظًا على أمانك، سيتم تسجيل خروجك تلقائيًا بسبب عدم النشاط.",
        timeLeft: "الوقت المتبقي: {{duration}}",
        staySignedIn: "حرّك الفأرة أو اضغط على أي مفتاح للبقاء مسجّل الدخول."
    },
    az: {
        title: "Hələ buradasınız?",
        message:
            "Təhlükəsizliyiniz üçün fəaliyyətsizlik səbəbindən hesabınızdan avtomatik çıxış ediləcək.",
        timeLeft: "Qalan vaxt: {{duration}}",
        staySignedIn:
            "Sessiyanı davam etdirmək üçün siçanı hərəkət etdirin və ya istənilən düyməni basın."
    },
    ca: {
        title: "Encara hi sou?",
        message: "Per la vostra seguretat, la sessió es tancarà automàticament per inactivitat.",
        timeLeft: "Temps restant: {{duration}}",
        staySignedIn: "Moveu el ratolí o premeu qualsevol tecla per mantenir la sessió iniciada."
    },
    cs: {
        title: "Jste stále tady?",
        message: "Z bezpečnostních důvodů budete kvůli nečinnosti automaticky odhlášeni.",
        timeLeft: "Zbývající čas: {{duration}}",
        staySignedIn: "Chcete-li zůstat přihlášeni, pohněte myší nebo stiskněte libovolnou klávesu."
    },
    da: {
        title: "Er du der stadig?",
        message: "Af sikkerhedsmæssige årsager bliver du automatisk logget ud på grund af inaktivitet.",
        timeLeft: "Resterende tid: {{duration}}",
        staySignedIn: "Bevæg musen, eller tryk på en vilkårlig tast for at forblive logget ind."
    },
    de: {
        title: "Sind Sie noch da?",
        message: "Zu Ihrer Sicherheit werden Sie wegen Inaktivität automatisch abgemeldet.",
        timeLeft: "Verbleibende Zeit: {{duration}}",
        staySignedIn:
            "Bewegen Sie die Maus oder drücken Sie eine beliebige Taste, um angemeldet zu bleiben."
    },
    el: {
        title: "Είστε ακόμα εδώ;",
        message: "Για την ασφάλειά σας, θα αποσυνδεθείτε αυτόματα λόγω αδράνειας.",
        timeLeft: "Χρόνος που απομένει: {{duration}}",
        staySignedIn:
            "Μετακινήστε το ποντίκι ή πατήστε οποιοδήποτε πλήκτρο για να παραμείνετε συνδεδεμένοι."
    },
    en: {
        title: "Are you still there?",
        message: "For your security, you will be signed out automatically due to inactivity.",
        timeLeft: "Time left: {{duration}}",
        staySignedIn: "Move your mouse or press any key to stay signed in."
    },
    es: {
        title: "¿Sigue ahí?",
        message: "Por su seguridad, la sesión se cerrará automáticamente por inactividad.",
        timeLeft: "Tiempo restante: {{duration}}",
        staySignedIn: "Mueva el ratón o pulse cualquier tecla para mantener la sesión iniciada."
    },
    eu: {
        title: "Hor jarraitzen duzu?",
        message: "Zure segurtasunerako, saioa automatikoki itxiko da jarduerarik ezagatik.",
        timeLeft: "Geratzen den denbora: {{duration}}",
        staySignedIn: "Mugitu sagua edo sakatu edozein tekla saioa hasita mantentzeko."
    },
    fa: {
        title: "هنوز اینجا هستید؟",
        message: "برای حفظ امنیت شما، به دلیل عدم فعالیت به‌طور خودکار از حساب خود خارج خواهید شد.",
        timeLeft: "زمان باقی‌مانده: {{duration}}",
        staySignedIn: "برای ماندن در حساب، ماوس را حرکت دهید یا کلیدی را فشار دهید."
    },
    fi: {
        title: "Oletko vielä paikalla?",
        message:
            "Turvallisuussyistä sinut kirjataan automaattisesti ulos, koska et ole ollut aktiivinen.",
        timeLeft: "Aikaa jäljellä: {{duration}}",
        staySignedIn: "Pysy kirjautuneena liikuttamalla hiirtä tai painamalla mitä tahansa näppäintä."
    },
    fr: {
        title: "Êtes-vous toujours là ?",
        message: "Pour votre sécurité, votre session va être fermée automatiquement pour inactivité.",
        timeLeft: "Temps restant : {{duration}}",
        staySignedIn: "Bougez la souris ou appuyez sur une touche pour rester connecté."
    },
    hr: {
        title: "Jeste li još tu?",
        message: "Radi vaše sigurnosti bit ćete automatski odjavljeni zbog neaktivnosti.",
        timeLeft: "Preostalo vrijeme: {{duration}}",
        staySignedIn: "Pomaknite miš ili pritisnite bilo koju tipku da biste ostali prijavljeni."
    },
    hu: {
        title: "Itt van még?",
        message: "Biztonsága érdekében inaktivitás miatt automatikusan kijelentkeztetjük.",
        timeLeft: "Hátralévő idő: {{duration}}",
        staySignedIn: "Mozgassa az egeret, vagy nyomjon meg egy billentyűt, hogy bejelentkezve maradjon."
    },
    hy: {
        title: "Դեռ այստե՞ղ եք",
        message:
            "Ձեր անվտանգության համար դուք ավտոմատ կերպով դուրս կգաք համակարգից անգործության պատճառով։",
        timeLeft: "Մնացած ժամանակը՝ {{duration}}",
        staySignedIn: "Շարժեք մկնիկը կամ սեղմեք ցանկացած ստեղն՝ համակարգում մնալու համար։"
    },
    id: {
        title: "Apakah Anda masih di sana?",
        message: "Demi keamanan, Anda akan dikeluarkan secara otomatis karena tidak ada aktivitas.",
        timeLeft: "Sisa waktu: {{duration}}",
        staySignedIn: "Gerakkan mouse atau tekan tombol apa saja untuk tetap masuk."
    },
    it: {
        title: "Sei ancora lì?",
        message: "Per la tua sicurezza, la sessione verrà chiusa automaticamente per inattività.",
        timeLeft: "Tempo rimanente: {{duration}}",
        staySignedIn: "Muovi il mouse o premi un tasto qualsiasi per restare connesso."
    },
    ja: {
        title: "まだご利用中ですか？",
        message: "セキュリティ保護のため、操作がない場合は自動的にサインアウトされます。",
        timeLeft: "残り時間: {{duration}}",
        staySignedIn: "サインインしたままにするには、マウスを動かすか、いずれかのキーを押してください。"
    },
    ka: {
        title: "ისევ აქ ხართ?",
        message: "თქვენი უსაფრთხოებისთვის, უმოქმედობის გამო სისტემიდან ავტომატურად გახვალთ.",
        timeLeft: "დარჩენილი დრო: {{duration}}",
        staySignedIn: "სისტემაში დასარჩენად გაამოძრავეთ მაუსი ან დააჭირეთ ნებისმიერ კლავიშს."
    },
    kk: {
        title: "Сіз әлі осындасыз ба?",
        message: "Қауіпсіздігіңіз үшін әрекетсіздікке байланысты жүйеден автоматты түрде шығарыласыз.",
        timeLeft: "Қалған уақыт: {{duration}}",
        staySignedIn: "Жүйеде қалу үшін тінтуірді қозғалтыңыз немесе кез келген пернені басыңыз."
    },
    ko: {
        title: "아직 계신가요?",
        message: "보안을 위해 활동이 없으면 자동으로 로그아웃됩니다.",
        timeLeft: "남은 시간: {{duration}}",
        staySignedIn: "로그인 상태를 유지하려면 마우스를 움직이거나 아무 키나 누르세요."
    },
    ky: {
        title: "Сиз дагы эле бул жердесизби?",
        message: "Коопсуздугуңуз үчүн аракетсиздиктен улам системадан автоматтык түрдө чыгарыласыз.",
        timeLeft: "Калган убакыт: {{duration}}",
        staySignedIn: "Системада калуу үчүн чычканды кыймылдатыңыз же каалаган баскычты басыңыз."
    },
    lt: {
        title: "Ar vis dar čia esate?",
        message: "Jūsų saugumui dėl neveiklumo būsite automatiškai atjungti.",
        timeLeft: "Liko laiko: {{duration}}",
        staySignedIn: "Norėdami likti prisijungę, pajudinkite pelę arba paspauskite bet kurį klavišą."
    },
    lv: {
        title: "Vai joprojām esat šeit?",
        message: "Jūsu drošības labad sesija neaktivitātes dēļ tiks automātiski pārtraukta.",
        timeLeft: "Atlikušais laiks: {{duration}}",
        staySignedIn: "Lai turpinātu sesiju, pakustiniet peli vai nospiediet jebkuru taustiņu."
    },
    nl: {
        title: "Bent u er nog?",
        message: "Voor uw veiligheid wordt u automatisch afgemeld wegens inactiviteit.",
        timeLeft: "Resterende tijd: {{duration}}",
        staySignedIn: "Beweeg uw muis of druk op een willekeurige toets om aangemeld te blijven."
    },
    no: {
        title: "Er du fortsatt der?",
        message: "Av sikkerhetshensyn blir du automatisk logget ut på grunn av inaktivitet.",
        timeLeft: "Gjenstående tid: {{duration}}",
        staySignedIn: "Beveg musen eller trykk på en tast for å forbli innlogget."
    },
    pl: {
        title: "Czy nadal tu jesteś?",
        message:
            "Ze względów bezpieczeństwa nastąpi automatyczne wylogowanie z powodu braku aktywności.",
        timeLeft: "Pozostały czas: {{duration}}",
        staySignedIn: "Porusz myszą lub naciśnij dowolny klawisz, aby pozostać zalogowanym."
    },
    pt: {
        title: "Ainda está aí?",
        message: "Para sua segurança, a sessão será terminada automaticamente por inatividade.",
        timeLeft: "Tempo restante: {{duration}}",
        staySignedIn: "Mova o rato ou prima qualquer tecla para manter a sessão iniciada."
    },
    "pt-BR": {
        title: "Você ainda está aí?",
        message: "Para sua segurança, sua sessão será encerrada automaticamente por inatividade.",
        timeLeft: "Tempo restante: {{duration}}",
        staySignedIn: "Mova o mouse ou pressione qualquer tecla para continuar conectado."
    },
    ro: {
        title: "Mai ești aici?",
        message: "Pentru siguranța ta, vei fi deconectat automat din cauza inactivității.",
        timeLeft: "Timp rămas: {{duration}}",
        staySignedIn: "Mișcă mouse-ul sau apasă orice tastă pentru a rămâne conectat."
    },
    ru: {
        title: "Вы ещё здесь?",
        message: "В целях безопасности будет выполнен автоматический выход из-за отсутствия активности.",
        timeLeft: "Оставшееся время: {{duration}}",
        staySignedIn: "Чтобы остаться в системе, переместите мышь или нажмите любую клавишу."
    },
    sk: {
        title: "Ste ešte tu?",
        message: "Z bezpečnostných dôvodov budete pre nečinnosť automaticky odhlásení.",
        timeLeft: "Zostávajúci čas: {{duration}}",
        staySignedIn: "Ak chcete zostať prihlásení, pohnite myšou alebo stlačte ľubovoľný kláves."
    },
    sl: {
        title: "Ste še vedno tu?",
        message: "Zaradi vaše varnosti boste ob neaktivnosti samodejno odjavljeni.",
        timeLeft: "Preostali čas: {{duration}}",
        staySignedIn: "Če želite ostati prijavljeni, premaknite miško ali pritisnite katero koli tipko."
    },
    sv: {
        title: "Är du kvar?",
        message: "Av säkerhetsskäl loggas du ut automatiskt på grund av inaktivitet.",
        timeLeft: "Återstående tid: {{duration}}",
        staySignedIn: "Rör musen eller tryck på valfri tangent för att förbli inloggad."
    },
    th: {
        title: "คุณยังอยู่หรือไม่?",
        message: "เพื่อความปลอดภัยของคุณ ระบบจะลงชื่อออกโดยอัตโนมัติเนื่องจากไม่มีการใช้งาน",
        timeLeft: "เวลาที่เหลือ: {{duration}}",
        staySignedIn: "เลื่อนเมาส์หรือกดปุ่มใดก็ได้เพื่อลงชื่อเข้าใช้ต่อไป"
    },
    tr: {
        title: "Hâlâ orada mısınız?",
        message: "Güvenliğiniz için, işlem yapılmadığından oturumunuz otomatik olarak kapatılacaktır.",
        timeLeft: "Kalan süre: {{duration}}",
        staySignedIn:
            "Oturumunuzu açık tutmak için farenizi hareket ettirin veya herhangi bir tuşa basın."
    },
    uk: {
        title: "Ви ще тут?",
        message: "З міркувань безпеки буде виконано автоматичний вихід через неактивність.",
        timeLeft: "Залишилося часу: {{duration}}",
        staySignedIn: "Щоб залишитися в системі, порухайте мишею або натисніть будь-яку клавішу."
    },
    vi: {
        title: "Bạn vẫn còn ở đó chứ?",
        message: "Để bảo mật, bạn sẽ tự động bị đăng xuất do không hoạt động.",
        timeLeft: "Thời gian còn lại: {{duration}}",
        staySignedIn: "Di chuyển chuột hoặc nhấn phím bất kỳ để duy trì đăng nhập."
    },
    "zh-Hans": {
        title: "您还在吗？",
        message: "为了保障您的安全，由于长时间未操作，系统将自动登出。",
        timeLeft: "剩余时间：{{duration}}",
        staySignedIn: "移动鼠标或按任意键即可保持登录状态。"
    },
    "zh-Hant": {
        title: "您還在嗎？",
        message: "為了保障您的安全，由於長時間未操作，系統將自動登出。",
        timeLeft: "剩餘時間：{{duration}}",
        staySignedIn: "移動滑鼠或按任意鍵即可保持登入狀態。"
    }
};

const LANGUAGE_TAG_ALIASES: Record<string, string> = {
    nb: "no",
    nn: "no",
    // Older versions of Keycloak use zh-CN and zh-TW
    zh: "zh-Hans",
    "zh-TW": "zh-Hant",
    "zh-HK": "zh-Hant",
    "zh-MO": "zh-Hant"
};

/**
 * Chrome does not have the translation of the units for these languages, Intl.NumberFormat would
 * output "32 seconds". In these languages the unit is invariable after a number.
 */
const SECOND_UNIT_BY_LANGUAGE_TAG: Record<string, string> = {
    az: "saniyə",
    eu: "segundo",
    hy: "վայրկյան",
    ka: "წამი",
    kk: "секунд",
    ky: "секунд"
};

/** Example: "fr-CA" -> "fr", "zh-TW" -> "zh-Hant", "xx" -> "en" */
function resolveLanguageTag(language: string | undefined): string {
    let languageTag = (language ?? "").replace(/_/g, "-");

    while (languageTag !== "") {
        const candidate = LANGUAGE_TAG_ALIASES[languageTag] ?? languageTag;

        if (translationsByLanguageTag[candidate] !== undefined) {
            return candidate;
        }

        languageTag = languageTag.split("-").slice(0, -1).join("-");
    }

    return FALLBACK_LANGUAGE_TAG;
}

export function getTranslations(params: { language: string | undefined }) {
    const languageTag = resolveLanguageTag(params.language);

    return {
        translations: translationsByLanguageTag[languageTag],
        formatSeconds: createFormatSeconds({ languageTag })
    };
}

function createFormatSeconds(params: { languageTag: string }): (seconds: number) => string {
    const { languageTag } = params;

    const secondUnit = SECOND_UNIT_BY_LANGUAGE_TAG[languageTag];

    if (secondUnit !== undefined) {
        return seconds => `${seconds} ${secondUnit}`;
    }

    // NOTE: Takes care of the plural rules.
    const numberFormat = new Intl.NumberFormat([languageTag, FALLBACK_LANGUAGE_TAG], {
        style: "unit",
        unit: "second",
        unitDisplay: "long"
    });

    return seconds => numberFormat.format(seconds);
}
