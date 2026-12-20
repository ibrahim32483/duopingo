// ===== INHALT: HIER KANNST DU SPRACHEN HINZUFÜGEN =====
// Wörter (Deutsch): Hallo|Tschüss|Danke|Bitte|Ja|Nein|Wasser|Freund
// l:1 = lateinische Schrift (dann gibt es Tipp-Aufgaben), s = Sprachcode für die Aussprache
const DE="Hallo|Tschüss|Danke|Bitte|Ja|Nein|Wasser|Freund".split("|");
const LG={
 en:{n:"Englisch",f:"🇬🇧",s:"en-US",l:1,w:"Hello|Goodbye|Thank you|Please|Yes|No|Water|Friend"},
 es:{n:"Spanisch",f:"🇪🇸",s:"es-ES",l:1,w:"Hola|Adiós|Gracias|Por favor|Sí|No|Agua|Amigo"},
 fr:{n:"Französisch",f:"🇫🇷",s:"fr-FR",l:1,w:"Bonjour|Au revoir|Merci|S'il vous plaît|Oui|Non|Eau|Ami"},
 it:{n:"Italienisch",f:"🇮🇹",s:"it-IT",l:1,w:"Ciao|Arrivederci|Grazie|Per favore|Sì|No|Acqua|Amico"},
 pt:{n:"Portugiesisch",f:"🇵🇹",s:"pt-PT",l:1,w:"Olá|Tchau|Obrigado|Por favor|Sim|Não|Água|Amigo"},
 nl:{n:"Niederländisch",f:"🇳🇱",s:"nl-NL",l:1,w:"Hallo|Tot ziens|Dank je|Alsjeblieft|Ja|Nee|Water|Vriend"},
 sv:{n:"Schwedisch",f:"🇸🇪",s:"sv-SE",l:1,w:"Hej|Hejdå|Tack|Snälla|Ja|Nej|Vatten|Vän"},
 pl:{n:"Polnisch",f:"🇵🇱",s:"pl-PL",l:1,w:"Cześć|Do widzenia|Dziękuję|Proszę|Tak|Nie|Woda|Przyjaciel"},
 tr:{n:"Türkisch",f:"🇹🇷",s:"tr-TR",l:1,w:"Merhaba|Hoşça kal|Teşekkürler|Lütfen|Evet|Hayır|Su|Arkadaş"},
 ru:{n:"Russisch",f:"🇷🇺",s:"ru-RU",w:"Привет|До свидания|Спасибо|Пожалуйста|Да|Нет|Вода|Друг"},
 ar:{n:"Arabisch",f:"🇸🇦",s:"ar-SA",w:"مرحبا|مع السلامة|شكراً|من فضلك|نعم|لا|ماء|صديق"},
 fa:{n:"Persisch",f:"🇮🇷",s:"fa-IR",w:"سلام|خداحافظ|ممنون|لطفاً|بله|نه|آب|دوست"},
 hi:{n:"Hindi",f:"🇮🇳",s:"hi-IN",w:"नमस्ते|अलविदा|धन्यवाद|कृपया|हाँ|नहीं|पानी|दोस्त"},
 zh:{n:"Chinesisch",f:"🇨🇳",s:"zh-CN",w:"你好|再见|谢谢|请|是|不|水|朋友"},
 ja:{n:"Japanisch",f:"🇯🇵",s:"ja-JP",w:"こんにちは|さようなら|ありがとう|お願いします|はい|いいえ|水|友達"},
 ko:{n:"Koreanisch",f:"🇰🇷",s:"ko-KR",w:"안녕하세요|안녕히 가세요|감사합니다|부탁합니다|네|아니요|물|친구"},
 af:{n:"Afrikaans",f:"🇿🇦",s:"af-ZA",l:1,w:"Hallo|Totsiens|Dankie|Asseblief|Ja|Nee|Water|Vriend"},
 sq:{n:"Albanisch",f:"🇦🇱",s:"sq-AL",l:1,w:"Përshëndetje|Mirupafshim|Faleminderit|Ju lutem|Po|Jo|Ujë|Mik"},
 am:{n:"Amharisch",f:"🇪🇹",s:"am-ET",w:"ሰላም|ደህና ሁን|አመሰግናለሁ|እባክህ|አዎ|አይ|ውሃ|ጓደኛ"},
 hy:{n:"Armenisch",f:"🇦🇲",s:"hy-AM",w:"Բարև|Ցտեսություն|Շնորհակալություն|Խնդրում եմ|Այո|Ոչ|Ջուր|Ընկեր"},
 bn:{n:"Bengalisch",f:"🇧🇩",s:"bn-BD",w:"হ্যালো|বিদায়|ধন্যবাদ|দয়া করে|হ্যাঁ|না|পানি|বন্ধু"},
 bg:{n:"Bulgarisch",f:"🇧🇬",s:"bg-BG",l:1,w:"Здравей|Довиждане|Благодаря|Моля|Да|Не|Вода|Приятел"},
 da:{n:"Dänisch",f:"🇩🇰",s:"da-DK",l:1,w:"Hej|Farvel|Tak|Vær så venlig|Ja|Nej|Vand|Ven"},
 et:{n:"Estnisch",f:"🇪🇪",s:"et-EE",l:1,w:"Tere|Nägemist|Aitäh|Palun|Jah|Ei|Vesi|Sõber"},
 fi:{n:"Finnisch",f:"🇫🇮",s:"fi-FI",l:1,w:"Hei|Näkemiin|Kiitos|Ole hyvä|Kyllä|Ei|Vesi|Ystävä"},
 ka:{n:"Georgisch",f:"🇬🇪",s:"ka-GE",w:"გამარჯობა|ნახვამდის|გმადლობთ|გთხოვთ|კი|არა|წყალი|მეგობარი"},
 el:{n:"Griechisch",f:"🇬🇷",s:"el-GR",w:"Γεια|Αντίο|Ευχαριστώ|Παρακαλώ|Ναι|Όχι|Νερό|Φίλος"},
 he:{n:"Hebräisch",f:"🇮🇱",s:"he-IL",w:"שלום|להתראות|תודה|בבקשה|כן|לא|מים|חבר"},
 id:{n:"Indonesisch",f:"🇮🇩",s:"id-ID",l:1,w:"Halo|Selamat tinggal|Terima kasih|Tolong|Ya|Tidak|Air|Teman"},
 ga:{n:"Irisch",f:"🇮🇪",s:"ga-IE",l:1,w:"Haileo|Slán|Go raibh maith agat|Le do thoil|Sea|Níl|Uisce|Cara"},
 is:{n:"Isländisch",f:"🇮🇸",s:"is-IS",l:1,w:"Halló|Bless|Takk|Vinsamlegast|Já|Nei|Vatn|Vinur"},
 ca:{n:"Katalanisch",f:"🇪🇸",s:"ca-ES",l:1,w:"Hola|Adéu|Gràcies|Si us plau|Sí|No|Aigua|Amic"},
 hr:{n:"Kroatisch",f:"🇭🇷",s:"hr-HR",l:1,w:"Bok|Doviđenja|Hvala|Molim|Da|Ne|Voda|Prijatelj"},
 ku:{n:"Kurdisch",f:"🏳️",s:"ku-TR",l:1,w:"Silav|Bi xatirê te|Spas|Ji kerema xwe|Erê|Na|Av|Heval"},
 lv:{n:"Lettisch",f:"🇱🇻",s:"lv-LV",l:1,w:"Sveiki|Uz redzēšanos|Paldies|Lūdzu|Jā|Nē|Ūdens|Draugs"},
 lt:{n:"Litauisch",f:"🇱🇹",s:"lt-LT",l:1,w:"Labas|Viso gero|Ačiū|Prašau|Taip|Ne|Vanduo|Draugas"},
 ms:{n:"Malaiisch",f:"🇲🇾",s:"ms-MY",l:1,w:"Hello|Selamat tinggal|Terima kasih|Tolong|Ya|Tidak|Air|Rakan"},
 ne:{n:"Nepalesisch",f:"🇳🇵",s:"ne-NP",w:"नमस्ते|फेरि भेटौला|धन्यवाद|कृपया|हो|होइन|पानी|मित्र"},
 no:{n:"Norwegisch",f:"🇳🇴",s:"no-NO",l:1,w:"Hei|Ha det|Takk|Vær så snill|Ja|Nei|Vann|Venn"},
 ps:{n:"Paschtu",f:"🇦🇫",s:"ps-AF",w:"سلام|خدای پامانه|مننه|مهرباني وکړئ|هو|نه|اوبه|ملګری"},
 ro:{n:"Rumänisch",f:"🇷🇴",s:"ro-RO",l:1,w:"Salut|La revedere|Mulțumesc|Te rog|Da|Nu|Apă|Prieten"},
 sr:{n:"Serbisch",f:"🇷🇸",s:"sr-RS",l:1,w:"Здраво|Довиђења|Хвала|Молим|Да|Не|Вода|Пријатељ"},
 sk:{n:"Slowakisch",f:"🇸🇰",s:"sk-SK",l:1,w:"Ahoj|Dovidenia|Ďakujem|Prosím|Áno|Nie|Voda|Priateľ"},
 sl:{n:"Slowenisch",f:"🇸🇮",s:"sl-SI",l:1,w:"Živjo|Nasvidenje|Hvala|Prosim|Da|Ne|Voda|Prijatelj"},
 sw:{n:"Suaheli",f:"🇹🇿",s:"sw-TZ",l:1,w:"Habari|Kwa heri|Asante|Tafadhali|Ndiyo|Hapana|Maji|Rafiki"},
 tl:{n:"Tagalog",f:"🇵🇭",s:"tl-PH",l:1,w:"Kamusta|Paalam|Salamat|Pakiusap|Oo|Hindi|Tubig|Kaibigan"},
 ta:{n:"Tamil",f:"🇮🇳",s:"ta-IN",w:"வணக்கம்|விடைபெறுகிறேன்|நன்றி|தயவு செய்து|ஆம்|இல்லை|தண்ணீர்|நண்பர்"},
 th:{n:"Thai",f:"🇹🇭",s:"th-TH",w:"สวัสดี|ลาก่อน|ขอบคุณ|กรุณา|ใช่|ไม่ใช่|น้ำ|เพื่อน"},
 cs:{n:"Tschechisch",f:"🇨🇿",s:"cs-CZ",l:1,w:"Ahoj|Sbohem|Děkuji|Prosím|Ano|Ne|Voda|Přítel"},
 uk:{n:"Ukrainisch",f:"🇺🇦",s:"uk-UA",l:1,w:"Привіт|До побачення|Дякую|Будь ласка|Так|Ні|Вода|Друг"},
 hu:{n:"Ungarisch",f:"🇭🇺",s:"hu-HU",l:1,w:"Sziasztok|Viszontlátásra|Köszönöm|Kérem|Igen|Nem|Víz|Barát"},
 ur:{n:"Urdu",f:"🇵🇰",s:"ur-PK",w:"السلام علیکم|خدا حافظ|شکریہ|براہ کرم|ہاں|نہیں|پانی|دوست"},
 vi:{n:"Vietnamesisch",f:"🇻🇳",s:"vi-VN",l:1,w:"Xin chào|Tạm biệt|Cảm ơn|Xin vui lòng|Có|Không|Nước|Bạn"},
 zu:{n:"Zulu",f:"🇿🇦",s:"zu-ZA",l:1,w:"Sawubona|Hamba kahle|Ngiyabonga|Ngiyacela|Yebo|Cha|Amanzi|Umngane"}
};
Object.values(LG).forEach(x=>x.w=x.w.split("|"));
const SECTIONS=["Hallo & Co","Wasser & Freunde","Wiederholung","Meister-Test"];
// =====================================================

const $=id=>document.getElementById(id);
const sh=a=>[...a].sort(()=>Math.random()-.5);
const norm=s=>s.normalize("NFD").replace(/[\u0300-\u036f.,!?'’ ]/g,"").toLowerCase();
const escapeHTML=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const ls={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const AUTH_API_ORIGIN=(
  window.Capacitor?.isNativePlatform?.() ||
  location.hostname.endsWith(".github.io")
) ? "https://duopingo-brown.vercel.app" : "";
let users=ls.get("sw-users",{}),me=ls.get("sw-me",null),D=null,C=null,Lz=null,authMode="login",pendingEmail=null,verificationToken=null,resetEmail=null,resetVerificationToken=null,resetStage="email",Quiz=null;
let theme=ls.get("sw-theme",matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");
function setTheme(t){
  theme=t;
  document.documentElement.dataset.theme=t;
  const button=$("theme");
  const dark=t==="dark";
  if(button){
    button.textContent=dark?"☀️":"🌙";
    button.setAttribute("aria-label",dark?"Helles Design aktivieren":"Dunkles Design aktivieren");
    button.setAttribute("title",dark?"Helles Design":"Dunkles Design");
  }
  const themeMeta=document.querySelector('meta[name="theme-color"]');
  if(themeMeta)themeMeta.content=dark?"#05070b":"#f4f8ff";
  ls.set("sw-theme",t);
}
setTheme(theme);
async function hash(s){try{const b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(s));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("")}catch(e){return btoa(unescape(encodeURIComponent(s)))}}
const save=()=>{if(me){users[me].data=D;ls.set("sw-users",users)}};
function saveActiveLesson(){
  if(!me||!D||!Lz||!C)return;
  D.activeLesson={
    course:C,
    li:Lz.li,
    ex:Lz.ex,
    q:Lz.q,
    hearts:Lz.hearts,
    xp:Lz.xp,
    mode:Lz.mode
  };
  save();
}
function restoreActiveLesson(){
  const active=D?.activeLesson;
  if(!active||!LG[active.course])return false;
  C=active.course;
  path(C);
  Lz={
    li:active.li,
    ex:active.ex,
    q:active.q,
    hearts:active.hearts,
    xp:active.xp,
    mode:active.mode
  };
  ren();
  return true;
}
function say(t,l){try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang=l;u.rate=.85;speechSynthesis.speak(u)}catch(e){}}
function stats(){$("st").textContent=D?`🔥 ${D.streak}  ⭐ ${D.xp}`:"";$("out").hidden=!me}
function bar(show,cls,msg,label,dis){const b=$("bar");b.hidden=!show;b.className=cls||"";$("msg").textContent=msg||"";$("main").textContent=label||"";$("main").disabled=!!dis}
const done=id=>D.p[id]||0;

// ---------- Login
function login(msg){authMode="login";pendingEmail=null;D=null;stats();bar(false);
  $("v").innerHTML=`<section class="auth-layout">
  <div class="auth-intro">
    <p class="eyebrow">LERNEN MIT LEICHTIGKEIT</p>
    <h1>Deine nächste Sprache beginnt mit einem Hallo.</h1>
    <p class="auth-lead">Kurze Lektionen, echte Fortschritte und ein guter Grund, morgen wiederzukommen.</p>
    <p class="brand-slogan">Duopingo – Learn something new every day.</p>
    <div class="memory-preview" aria-label="Vorschau einer Englischlektion">
      <div class="lesson-card-top"><span class="lesson-tag">DEINE MINI-LEKTION</span><span class="lesson-count">01 <i>/</i> 04</span></div>
      <div class="lesson-question"><span class="lesson-flag">🇬🇧</span><span><small>ENGLISCH · LEKTION 1</small><strong>Wie sagt man „Hallo“?</strong></span></div>
      <div class="lesson-answer"><span>Hello!</span><span class="answer-check">✓</span></div>
      <div class="lesson-progress"><span></span></div>
      <p class="lesson-note">✨ Ein neues Wort ist schon deins</p>
    </div>
    <ul class="benefits"><li><span>✓</span>In deinem Tempo lernen</li><li><span>✓</span>Fortschritte direkt sehen</li></ul>
  </div>
  <div class="box auth-panel">
    <div class="auth-panel-top"><span class="auth-icon">🌱</span><span>KOSTENLOS STARTEN</span></div>
    <div class="auth-tabs" aria-label="Anmeldeoption">
      <button class="auth-tab active" id="mode-in" type="button" aria-pressed="true">Anmelden</button>
      <button class="auth-tab" id="mode-reg" type="button" aria-pressed="false">Konto erstellen</button>
    </div>
    <h2 id="auth-title">Willkommen zurück</h2>
    <p class="muted" id="auth-description">Melde dich an und mach dort weiter, wo du aufgehört hast.</p>
    <form id="auth-form">
      <div id="username-group">
        <label id="username-label" for="un">Nutzername oder E‑Mail-Adresse</label>
        <input id="un" name="username" autocomplete="username" placeholder="Nutzername oder name@beispiel.de" required>
      </div>
      <div id="email-group" hidden>
        <label for="email">Deine E‑Mail-Adresse</label>
        <input id="email" name="email" type="email" autocomplete="email" placeholder="name@beispiel.de">
      </div>
      <div id="password-group">
        <label for="pw">Passwort</label>
        <input id="pw" name="password" type="password" autocomplete="current-password" placeholder="Mindestens 4 Zeichen" required minlength="4">
      </div>
      <label class="auth-consent" id="marketing-consent" hidden>
        <input id="marketing-opt-in" name="marketing-opt-in" type="checkbox">
        <span>Ich möchte gelegentlich Neuigkeiten und Werbung zu Duopingo per E‑Mail erhalten. Das ist freiwillig und kann jederzeit beendet werden.</span>
      </label>
      <div id="verification-group" hidden>
        <label for="verification-code">Bestätigungscode</label>
        <input id="verification-code" name="verification-code" inputmode="numeric" autocomplete="one-time-code" placeholder="Sechsstelliger Code" maxlength="6" pattern="[0-9]{6}">
        <button class="resend-code" id="resend-code" type="button" hidden>Code erneut senden</button>
      </div>
      <div id="reset-email-group" hidden>
        <label for="reset-email">E‑Mail-Adresse deines Kontos</label>
        <input id="reset-email" name="reset-email" type="email" autocomplete="email" placeholder="name@beispiel.de">
      </div>
      <div id="reset-code-group" hidden>
        <label for="reset-code">Bestätigungscode</label>
        <input id="reset-code" name="reset-code" inputmode="numeric" autocomplete="one-time-code" placeholder="Sechsstelliger Code" maxlength="6" pattern="[0-9]{6}">
        <button class="resend-code" id="resend-reset-code" type="button">Code erneut senden</button>
      </div>
      <div id="reset-password-group" hidden>
        <label for="reset-password">Neues Passwort</label>
        <input id="reset-password" name="reset-password" type="password" autocomplete="new-password" placeholder="Mindestens 4 Zeichen" minlength="4">
      </div>
      <div class="err" id="err" role="alert" aria-live="polite">${msg||""}</div>
      <button class="btn auth-submit" id="auth-submit" type="submit">Anmelden</button>
    </form>
    <button class="auth-link" id="forgot-password" type="button">Passwort vergessen?</button>
    <div class="auth-divider" id="auth-divider"><span>oder</span></div>
    <button class="btn alt guest-btn" id="guest" type="button">Ohne Konto als Gast starten <span aria-hidden="true">→</span></button>
    <p class="muted fine-print">Dein Konto und Lernstand werden nur in diesem Browser gespeichert. Passwort zurücksetzen geht daher nur hier.</p>
  </div>
  </section>`}
function setAuthMode(mode){
  authMode=mode;
  pendingEmail=null;
  verificationToken=null;
  resetEmail=null;
  resetVerificationToken=null;
  resetStage="email";
  const registering=mode==="register";
  $("mode-in").classList.toggle("active",!registering);
  $("mode-in").setAttribute("aria-pressed",String(!registering));
  $("mode-reg").classList.toggle("active",registering);
  $("mode-reg").setAttribute("aria-pressed",String(registering));
  $("auth-title").textContent=registering?"Dein Lernabenteuer beginnt hier":"Willkommen zurück";
  $("auth-description").textContent=registering?"Erstelle dein Konto und speichere deinen Fortschritt.":"Melde dich an und mach dort weiter, wo du aufgehört hast.";
  $("auth-submit").textContent=registering?"Konto erstellen":"Anmelden";
  $("username-group").hidden=false;
  $("username-label").textContent=registering?"Dein Name":"Nutzername oder E‑Mail-Adresse";
  $("un").required=true;
  $("un").placeholder=registering?"Zum Beispiel Alex":"Nutzername oder name@beispiel.de";
  $("password-group").hidden=false;
  $("pw").required=true;
  $("pw").autocomplete=registering?"new-password":"current-password";
  $("email-group").hidden=!registering;
  $("email").required=registering;
  $("email").readOnly=false;
  $("marketing-consent").hidden=!registering;
  $("marketing-opt-in").checked=false;
  $("verification-group").hidden=true;
  $("verification-code").required=false;
  $("verification-code").value="";
  $("resend-code").hidden=true;
  $("reset-email-group").hidden=true;
  $("reset-email").required=false;
  $("reset-email").readOnly=false;
  $("reset-email").value="";
  $("reset-code-group").hidden=true;
  $("reset-code").required=false;
  $("reset-code").value="";
  $("reset-password-group").hidden=true;
  $("reset-password").required=false;
  $("reset-password").value="";
  $("forgot-password").hidden=registering||mode==="reset";
  $("auth-divider").hidden=mode==="reset";
  $("guest").hidden=mode==="reset";
  $("err").textContent="";
}
function enter(n){
  me=n;
  D=Object.assign({xp:0,streak:0,last:"",p:{}},users[n].data);
  ls.set("sw-me",n);
  if(!restoreActiveLesson())home();
}
function findUsersByEmail(email){const normalized=email.trim().toLowerCase();return Object.keys(users).filter(name=>users[name]?.email?.trim().toLowerCase()===normalized)}
async function doLogin(){
  const identifier=$("un").value.trim();
  const username=users[identifier]?identifier:Object.keys(users).find(name=>users[name]?.email?.toLowerCase()===identifier.toLowerCase());
  if(!username||!users[username].h||users[username].h!==await hash($("pw").value))return $("err").textContent="Nutzername/E-Mail-Adresse oder Passwort stimmt nicht.";
  enter(username)
}
function startPasswordReset(){
  setAuthMode("reset");
  $("auth-title").textContent="Passwort zurücksetzen";
  $("auth-description").textContent="Gib die E‑Mail-Adresse deines Kontos ein. Wir senden dir einen Bestätigungscode.";
  $("auth-submit").textContent="Code anfordern";
  $("username-group").hidden=true;
  $("un").required=false;
  $("password-group").hidden=true;
  $("pw").required=false;
  $("reset-email-group").hidden=false;
  $("reset-email").required=true;
}
async function requestPasswordReset(){
  const email=$("reset-email").value.trim().toLowerCase();
  if(!email)return $("err").textContent="Bitte gib deine E‑Mail-Adresse ein.";
  const matchingUsers=findUsersByEmail(email);
  if(!matchingUsers.length)return $("err").textContent="Für diese E‑Mail-Adresse wurde in diesem Browser kein Konto gefunden.";
  if(matchingUsers.length>1)return $("err").textContent="Mit dieser E‑Mail-Adresse sind mehrere Konten verknüpft. Bitte melde dich mit deinem Nutzernamen an.";
  const result=await postAuth("/api/send-code",{email});
  resetEmail=email;
  resetVerificationToken=result.verificationToken||null;
  resetStage="verify";
  $("reset-email").readOnly=true;
  $("reset-code-group").hidden=false;
  $("reset-code").required=true;
  $("reset-code").focus();
  $("reset-password-group").hidden=false;
  $("reset-password").required=true;
  $("auth-submit").textContent="Passwort ändern";
  $("err").textContent="Der Code wurde versendet. Prüfe auch deinen Spam-Ordner.";
}
async function resendPasswordResetCode(){
  if(!resetEmail)return;
  $("resend-reset-code").disabled=true;
  try{
    const result=await postAuth("/api/send-code",{email:resetEmail});
    resetVerificationToken=result.verificationToken||null;
    $("reset-code").value="";
    $("err").textContent="Ein neuer Code wurde versendet.";
  }catch(error){$("err").textContent=error.message}
  finally{$("resend-reset-code").disabled=false}
}
async function completePasswordReset(){
  const code=$("reset-code").value.trim(),password=$("reset-password").value;
  if(!/^\d{6}$/.test(code))return $("err").textContent="Bitte gib den sechsstelligen Code aus der E‑Mail ein.";
  if(password.length<4)return $("err").textContent="Das neue Passwort muss mindestens 4 Zeichen lang sein.";
  if(!resetEmail||!resetVerificationToken)return $("err").textContent="Bitte fordere zuerst einen neuen Code an.";
  const result=await postAuth("/api/verify-code",{email:resetEmail,code,verificationToken:resetVerificationToken});
  if(!result.verified)return $("err").textContent="Der Code konnte nicht bestätigt werden.";
  const [username]=findUsersByEmail(resetEmail);
  if(!username)return $("err").textContent="Das Konto wurde in diesem Browser nicht gefunden.";
  users[username].h=await hash(password);
  ls.set("sw-users",users);
  setAuthMode("login");
  $("un").value=resetEmail;
  $("pw").value="";
  $("err").textContent="Passwort geändert. Melde dich jetzt mit deiner E‑Mail-Adresse und dem neuen Passwort an.";
}
async function postAuth(path,body){
  let response;
  try{
    response=await fetch(`${AUTH_API_ORIGIN}${path}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});
  }catch{
    throw new Error("Der E‑Mail-Dienst ist nicht erreichbar. Öffne bitte die veröffentlichte Duopingo-Website mit API-Unterstützung.");
  }
  const contentType=response.headers.get("content-type")||"";
  if(!contentType.includes("application/json")){
    if(location.hostname.endsWith(".github.io")){
      throw new Error("GitHub Pages kann keine Bestätigungscodes versenden. Dafür muss Duopingo mit einem API-Server geöffnet werden.");
    }
    throw new Error(`Der API-Server antwortet nicht mit JSON (HTTP ${response.status}). Bitte prüfe die Server-Konfiguration.`);
  }
  let result;
  try{result=await response.json()}catch{
    throw new Error("Der API-Server hat ungültige JSON-Daten gesendet. Bitte prüfe die Server-Konfiguration.");
  }
  if(!response.ok){
    if(response.status===401&&String(result.message||"").includes("Protected by Vercel Authentication")){
      throw new Error("Vercel schützt diese Website noch mit einer Anmeldung. Die öffentliche Vercel-Adresse muss freigegeben werden.");
    }
    throw new Error(result.error||result.message||"Die Anfrage ist fehlgeschlagen.");
  }
  return result;
}
async function requestCode(email){
  const result=await postAuth("/api/send-code",{email});
  verificationToken=result.verificationToken||null;
  pendingEmail=email;
  $("verification-group").hidden=false;
  $("verification-code").required=true;
  $("verification-code").value="";
  $("resend-code").hidden=false;
  $("email").readOnly=true;
  $("auth-submit").textContent="Code bestätigen & Konto erstellen";
  $("verification-code").focus();
  $("err").textContent="Der Code wurde versendet. Prüfe auch deinen Spam-Ordner.";
}
async function doReg(){
  const n=$("un").value.trim(),p=$("pw").value,email=$("email").value.trim().toLowerCase();
  if(n.length<2||p.length<4)return $("err").textContent="Name: mind. 2 Zeichen, Passwort: mind. 4.";
  if(users[n]||n==="Gast")return $("err").textContent="Diesen Namen gibt es schon.";
  if(!email)return $("err").textContent="Bitte gib deine E‑Mail-Adresse ein.";
  if(findUsersByEmail(email).length)return $("err").textContent="Für diese E‑Mail-Adresse gibt es bereits ein Konto.";
  if(pendingEmail!==email)return requestCode(email);
  const code=$("verification-code").value.trim();
  if(!/^\d{6}$/.test(code))return $("err").textContent="Bitte gib den sechsstelligen Code aus der E‑Mail ein.";
  if(!verificationToken)return $("err").textContent="Bitte fordere zuerst einen neuen Code an.";
  const result=await postAuth("/api/verify-code",{email,code,verificationToken});
  if(!result.verified)return $("err").textContent="Die E‑Mail-Adresse konnte nicht bestätigt werden.";
  users[n]={h:await hash(p),email,marketingOptIn:$("marketing-opt-in").checked,data:{}};ls.set("sw-users",users);enter(n)}
async function resendCode(){
  if(!pendingEmail)return;
  $("resend-code").disabled=true;
  try{await requestCode(pendingEmail)}
  catch(error){$("err").textContent=error.message}
  finally{$("resend-code").disabled=false}
}

// ---------- Startseite & Pfad
function home(q){Lz=null;C=null;stats();bar(false);const f=(q||"").toLowerCase();
  const ids=Object.keys(LG).filter(k=>LG[k].n.toLowerCase().includes(f));
  $("v").innerHTML=`<section class="learning-dashboard">
    ${appNav("learn")}
    <div class="language-center">
      <div class="dashboard-heading"><div><p class="eyebrow">DEIN NÄCHSTER SCHRITT</p><h1>Hallo, ${escapeHTML(me)}!</h1></div><span class="streak-pill">🔥 ${D.streak||0} Tage</span></div>
      <p class="muted">Welche Sprache möchtest du lernen?</p>
      <input id="q" class="language-search" placeholder="Sprache suchen …" value="${escapeHTML(q||"")}" aria-label="Sprache suchen">
      <div class="course-grid">${ids.map(k=>{
    const available=Array.isArray(LG[k].w)&&LG[k].w.length===8;
    return `<button class="course ${available?"":"unavailable"}" data-course="${available?k:""}" ${available?"":"disabled"}><span class="fl">${LG[k].f}</span><span>${LG[k].n}<small>${available?done(k)+" von 4 Lektionen":"Bald verfügbar"}</small></span></button>`;
  }).join("")||"<p class='muted'>Nichts gefunden.</p>"}</div>
      <h2>Alle Sprachkurse</h2><p class="muted">${ids.length} Sprachen stehen zur Auswahl.</p>
    </div>
    <aside class="learning-sidebar">
      <section class="side-card goal-card"><div class="side-card-title"><b>Tagesziel</b><span>${Math.min(D.xp||0,50)} / 50 XP</span></div><div class="goal-ring"><span>◎</span><b>${Math.round(Math.min((D.xp||0)/50,1)*100)}%</b></div></section>
      <section class="side-card streak-card"><div class="side-card-title"><b>Deine Serie</b><span>🔥 ${D.streak||0}</span></div><div class="week-row">${["M","D","M","D","F","S","S"].map((day,i)=>`<span class="${i<Math.min(D.streak||0,7)?"active":""}">${day}</span>`).join("")}</div></section>
      <section class="side-card league-card"><div class="side-card-title"><b>Bronze-Liga</b><span>Diese Woche</span></div><p><b>Weiter so!</b><br><span class="muted">Verdiene heute 10 XP.</span></p></section>
    </aside>
  </section>
  ${memorySection()}
  `;
  if($("memory-repeat"))updateRetention();
  if(q){const i=$("q");i.focus();i.setSelectionRange(q.length,q.length)}}
const MEMORY_WORDS=[
  {de:"Hallo",en:"Hello"},
  {de:"Wasser",en:"Water"},
  {de:"Freund",en:"Friend"},
  {de:"Danke",en:"Thank you"},
  {de:"Bitte",en:"Please"}
];
function memorySection(){
  return `<section class="memory-section" aria-labelledby="memory-title">
    <div class="memory-heading"><p class="eyebrow">WIE MERKEN WIR UNS WÖRTER?</p><h2 id="memory-title">Wie lernt dein Gehirn Wörter?</h2><p>Merke dir diese 5 Wörter. Danach fragen wir dich ab – ohne Stress.</p></div>
    <div class="memory-demo">
      <div class="memory-quiz">
        <div class="memory-status"><span id="memory-step">Phase 1: Merken</span><b id="memory-count">5 Sekunden</b></div>
        <div id="memory-stage" class="memory-stage">${MEMORY_WORDS.map(word=>`<div class="memory-word"><small>Deutsch</small><strong>${word.de}</strong><span>${word.en}</span></div>`).join("")}</div>
        <button class="btn memory-start" id="memory-start" type="button" data-memory-start>Wörter merken starten</button>
      </div>
      <div class="retention-demo">
        <div class="retention-title"><div><small>DEIN WIEDERHOLEN</small><strong>Wort-Aktivität</strong></div><b id="retention-score">72%</b></div>
        <label for="memory-repeat">Wie oft wiederholst du?</label>
        <input id="memory-repeat" type="range" min="0" max="3" value="1" step="1" aria-describedby="memory-repeat-label">
        <div id="memory-repeat-label" class="repeat-label"><span>Nie</span><span>Manchmal</span><span>Regelmäßig</span><span>Jede Woche</span></div>
        <div class="retention-chart" aria-label="Erinnerung nach Zeit">
          ${[["Nach 1 Tag",85],["Nach 1 Woche",64],["Nach 1 Monat",42]].map(([label,height])=>`<div class="retention-bar"><span><i style="height:${height}%"></i></span><small>${label}</small></div>`).join("")}
        </div>
        <p id="retention-explanation">Einmal üben ist gut. Regelmäßiges Wiederholen hilft deinem Gehirn, das Wort stärker zu behalten.</p>
      </div>
    </div>
  </section>`;
}
function startMemoryQuiz(){
  if(!$("memory-stage"))return;
  const stage=$("memory-stage"),status=$("memory-count"),step=$("memory-step"),button=$("memory-start");
  button.disabled=true;
  button.textContent="Wörter werden gezeigt";
  delete button.dataset.memoryRestart;
  delete button.dataset.memoryCheck;
  stage.innerHTML=MEMORY_WORDS.map(word=>`<div class="memory-word"><small>Deutsch</small><strong>${word.de}</strong><span class="word-hidden">?</span></div>`).join("");
  step.textContent="Phase 1: Merken";
  let seconds=5;
  status.textContent=`${seconds} Sekunden`;
  stage.classList.add("memorizing");
  stage.innerHTML=MEMORY_WORDS.map(word=>`<div class="memory-word"><small>Deutsch</small><strong>${word.de}</strong><span>${word.en}</span></div>`).join("");
  const timer=setInterval(()=>{
    seconds--;
    status.textContent=`${Math.max(seconds,0)} Sekunden`;
    if(seconds<=0){
      clearInterval(timer);
      stage.classList.remove("memorizing");
      step.textContent="Phase 2: Abfragen";
      status.textContent="Jetzt deine Antwort";
      stage.innerHTML=MEMORY_WORDS.map((word,index)=>`<div class="memory-word memory-question"><small>Auf Deutsch</small><strong>${word.de}</strong><input data-memory-answer="${index}" aria-label="Englische Übersetzung für ${word.de}" placeholder="Auf Englisch"></div>`).join("");
      button.textContent="Antworten prüfen";
      button.disabled=false;
      button.dataset.memoryCheck="true";
    }
  },1000);
}
function checkMemoryQuiz(){
  const answers=[...document.querySelectorAll("[data-memory-answer]")];
  let correct=0;
  answers.forEach((input,index)=>{
    const expected=MEMORY_WORDS[index].en;
    const given=input.value.trim().toLowerCase();
    const ok=given===expected.toLowerCase();
    if(ok)correct++;
    input.classList.toggle("memory-ok",ok);
    input.classList.toggle("memory-miss",!ok);
  });
  $("memory-step").textContent="So viele Wörter sitzen:";
  $("memory-count").textContent=`${correct} von 5`;
  const button=$("memory-start");
  button.textContent="Noch einmal merken";
  button.dataset.memoryCheck="false";
  button.dataset.memoryRestart="true";
}
function updateRetention(){
  const level=Number($("memory-repeat").value);
  const bonus=[0,6,13,22][level];
  const bases=[85,64,42];
  const scores=bases.map(value=>Math.min(96,value+bonus));
  const bars=document.querySelectorAll(".retention-bar i");
  bars.forEach((bar,index)=>{
    bar.style.height=`${scores[index]}%`;
  });
  const average=Math.round(scores.reduce((sum,value)=>sum+value,0)/scores.length);
  $("retention-score").textContent=`${average}%`;
  $("memory-repeat-label").dataset.level=level;
  $("retention-explanation").textContent=[
    "Ohne Wiederholung verschwinden Wörter schnell wieder.",
    "Einmal wiederholen hilft. Noch besser wird es mit festen Abständen.",
    "Mehrere Wiederholungen helfen deinem Gehirn, Wörter länger zu behalten.",
    "Regelmäßige Wiederholungen halten Wörter nach Tagen, Wochen und Monaten aktiv."
  ][level];
}
function appNav(active){
  return `<aside class="learn-nav" aria-label="Hauptnavigation">
    <button class="learn-nav-item ${active==="learn"?"active":""}" id="nav-learn" type="button"><span>⌂</span><b>LERNEN</b></button>
    <button class="learn-nav-item ${active==="quiz"?"active":""}" id="nav-quiz" type="button"><span>⌖</span><b>QUIZ</b></button>
    <button class="learn-nav-item ${active==="rank"?"active":""}" id="nav-rank" type="button"><span>♛</span><b>RANG</b></button>
    <button class="learn-nav-item ${active==="profile"?"active":""}" id="nav-profile" type="button"><span>◉</span><b>PROFIL</b></button>
  </aside>`;
}
function quizPage(){
  Quiz={i:0,score:0,answered:false};
  bar(false);
  renderQuiz();
}
function renderQuiz(){
  const words=[
    ["Hallo","Hello"],["Danke","Thank you"],["Wasser","Water"],["Freund","Friend"],
    ["Bitte","Please"],["Ja","Yes"],["Nein","No"],["Tschüss","Goodbye"]
  ];
  const total=6;
  const current=words[Quiz.i%words.length];
  const wrong=["Hello","Hi","Goodbye","Please","Thank you","Yes","No","Water","Friend","Hello"];
  const options=sh([current[1],...sh(wrong.filter(x=>x!==current[1])).slice(0,3)]);
  const progress=((Quiz.i)/total)*100;
  $("v").innerHTML=`<section class="app-page quiz-page">
    ${appNav("quiz")}
    <div class="app-content">
      <div class="app-heading"><div><p class="eyebrow">SCHNELLES TRAINING</p><h1>Mini-Quiz</h1></div><span class="streak-pill">⭐ ${D.xp||0} XP</span></div>
      ${Quiz.i>=total?`<div class="quiz-result"><div class="quiz-result-icon">🏆</div><p class="eyebrow">QUIZ BEENDET</p><h2>${Quiz.score} von ${total} richtig</h2><p>${Quiz.score>=4?"Stark gemacht – du kennst die wichtigsten Wörter!":"Weiter üben – Wiederholung bringt dich weiter!"}</p><button class="btn" id="quiz-restart" type="button">Noch einmal spielen</button></div>`:
      `<div class="quiz-progress"><span style="width:${progress}%"></span></div>
       <div class="quiz-card"><p>Frage ${Quiz.i+1} von ${total}</p><h2>Was heißt „${current[0]}“ auf Englisch?</h2>
       <div class="quiz-options">${options.map((option,index)=>`<button class="quiz-option" data-quiz-answer="${option}" type="button"><span>${String.fromCharCode(65+index)}</span><b>${option}</b></button>`).join("")}</div>
       <div id="quiz-feedback" class="quiz-feedback" aria-live="polite"></div></div>`}
    </div>
  </section>`;
}
function answerQuiz(answer){
  if(!Quiz||Quiz.answered)return;
  const words=[["Hallo","Hello"],["Danke","Thank you"],["Wasser","Water"],["Freund","Friend"],["Bitte","Please"],["Ja","Yes"]];
  const correct=words[Quiz.i][1];
  Quiz.answered=true;
  const ok=answer===correct;
  if(ok)Quiz.score++;
  document.querySelectorAll("[data-quiz-answer]").forEach(button=>{
    button.disabled=true;
    if(button.dataset.quizAnswer===correct)button.classList.add("correct");
    else if(button.dataset.quizAnswer===answer)button.classList.add("incorrect");
  });
  $("quiz-feedback").innerHTML=`<div><b>${ok?"Richtig!":"Nicht ganz!"}</b><span>${correct}</span></div><button class="btn" id="quiz-next" type="button">${Quiz.i+1>=6?"Ergebnis":"Weiter"}</button>`;
}
function nextQuiz(){
  if(!Quiz)return;
  Quiz.i++;
  Quiz.answered=false;
  if(Quiz.i>=6){const xp=Quiz.score*5;D.xp=(D.xp||0)+xp;save();stats();}
  renderQuiz();
}
function rankPage(){
  bar(false);
  const xp=D.xp||0;
  const players=[
    ["Mia",xp+640,"🇩🇪"],["Leo",xp+490,"🇦🇹"],["Sam",xp+360,"🇨🇭"],
    [escapeHTML(me||"Gast"),xp,"⭐"],["Noah",Math.max(20,xp-90),"🇳🇱"],
    ["Emma",Math.max(12,xp-160),"🇧🇪"],["Lina",Math.max(8,xp-220),"🇩🇰"],
    ["Jonas",Math.max(5,xp-280),"🇸🇪"]
  ].sort((a,b)=>b[1]-a[1]);
  const list=players.map((player,index)=>`<div class="rank-row ${player[0]===(me||"Gast")?"you":""}"><b class="rank-place">${index+1}</b><span class="rank-avatar">${player[2]}</span><div><strong>${player[0]}</strong><small>${index<3?"Bronze-Liga":"Freundliche Liga"}</small></div><b class="rank-xp">${player[1]} XP</b></div>`).join("");
  $("v").innerHTML=`<section class="app-page rank-page">${appNav("rank")}<div class="app-content"><div class="app-heading"><div><p class="eyebrow">WÖCHENTLICHE ÜBERSICHT</p><h1>Bronze-Liga</h1></div><span class="streak-pill">Diese Woche</span></div><div class="league-banner"><div><span>♛</span></div><p><b>Bleib in den Top 5</b><br><small>Die besten Spieler steigen auf.</small></p><strong>${xp} XP</strong></div><div class="rank-list">${list}</div></div></section>`;
}
function profilePage(){
  bar(false);
  const xp=D.xp||0,streak=D.streak||0;
  const courses=Object.values(D.p||{}).filter(Boolean).length;
  const user=escapeHTML(me||"Gast");
  const avatar=users[me]?.avatar;
  const marketingOptIn=users[me]?.marketingOptIn===true;
  const avatarContent=avatar
    ? `<img src="${escapeHTML(avatar)}" alt="Profilbild von ${user}">`
    : user.slice(0,1).toUpperCase();
  $("v").innerHTML=`<section class="app-page profile-page">${appNav("profile")}<div class="app-content"><div class="app-heading"><div><p class="eyebrow">DEIN KONTO</p><h1>Profil</h1></div></div><div class="profile-card"><div class="profile-avatar" id="profile-avatar">${avatarContent}</div><div class="profile-details"><p>Angemeldet als</p><h2>${user}</h2><small>Duopingo-Lernende:r</small><div class="profile-photo-actions"><button class="btn alt" id="profile-photo-button" type="button">Profilbild wählen</button><button class="profile-remove-photo" id="profile-photo-remove" type="button" ${avatar?"":"hidden"}>Bild entfernen</button></div><input id="profile-photo-input" type="file" accept="image/*" capture="user" hidden><small id="profile-photo-status" class="profile-photo-status" role="status" aria-live="polite"></small></div></div><label class="profile-email-consent"><input id="profile-marketing-opt-in" type="checkbox" ${marketingOptIn?"checked":""}><span><b>Werbe-E-Mails erhalten</b><small>Neuigkeiten und Angebote über Duopingo.</small></span></label><div class="profile-stats"><div><span>⭐</span><b>${xp}</b><small>Gesamt-XP</small></div><div><span>🔥</span><b>${streak}</b><small>Serientage</small></div><div><span>✓</span><b>${courses}</b><small>Kurse abgeschlossen</small></div></div><div class="profile-actions"><button class="btn alt" id="profile-home" type="button">Weiter lernen</button><button class="btn logout-btn" id="profile-logout" type="button">Abmelden</button></div></div></section>`;
}
async function setProfilePhoto(file){
  if(!file)return;
  if(!file.type.startsWith("image/")){
    $("profile-photo-status").textContent="Bitte wähle eine Bilddatei aus.";
    return;
  }
  if(file.size>8*1024*1024){
    $("profile-photo-status").textContent="Das Bild darf höchstens 8 MB groß sein.";
    return;
  }
  $("profile-photo-status").textContent="Bild wird vorbereitet...";
  const dataUrl=await new Promise((resolve,reject)=>{
    const reader=new FileReader();
    reader.onload=()=>resolve(reader.result);
    reader.onerror=()=>reject(new Error("Das Bild konnte nicht gelesen werden."));
    reader.readAsDataURL(file);
  }).catch(error=>{
    $("profile-photo-status").textContent=error.message;
    return null;
  });
  if(!dataUrl)return;
  const image=await new Promise((resolve,reject)=>{
    const img=new Image();
    img.onload=()=>resolve(img);
    img.onerror=()=>reject(new Error("Das Bildformat wird nicht unterstützt."));
    img.src=dataUrl;
  }).catch(error=>{
    $("profile-photo-status").textContent=error.message;
    return null;
  });
  if(!image)return;
  const size=320;
  const canvas=document.createElement("canvas");
  canvas.width=size;
  canvas.height=size;
  const context=canvas.getContext("2d");
  if(!context){
    $("profile-photo-status").textContent="Das Profilbild konnte nicht verarbeitet werden.";
    return;
  }
  const sourceSize=Math.min(image.naturalWidth,image.naturalHeight);
  const sourceX=(image.naturalWidth-sourceSize)/2;
  const sourceY=(image.naturalHeight-sourceSize)/2;
  context.fillStyle="#0b1018";
  context.fillRect(0,0,size,size);
  context.drawImage(image,sourceX,sourceY,sourceSize,sourceSize,0,0,size,size);
  const resized=canvas.toDataURL("image/jpeg",0.82);
  users[me].avatar=resized;
  ls.set("sw-users",users);
  profilePage();
}
function path(id){const L=LG[id];if(!L||!Array.isArray(L.w)||L.w.length!==8)return;Lz=null;C=id;stats();bar(false);const d=done(id);
  const icons=["👋","💧","🔁","🏆"];
  const descriptions=["Begrüßungen und erste Wörter","Nützliche Wörter für jeden Tag","Wiederholung festigt dein Wissen","Zeig, was du schon gelernt hast"];
  const lessons=SECTIONS.map((title,i)=>{
    const state=i<d?"complete":i===d?"current":"locked";
    const status=state==="complete"?"Abgeschlossen":state==="current"?"Jetzt lernen":"Noch gesperrt";
    const mark=state==="complete"?"✓":state==="current"?"→":"🔒";
    return `<div class="learning-node-wrap ${state}" ${i%2?"style=\"--node-offset:-76px\"":"style=\"--node-offset:76px\""}>
      <button class="learning-node ${state}" data-les="${i}" ${state==="locked"?"disabled":""} ${state==="current"?'aria-current="step"':""} aria-label="Lektion ${i+1}: ${title} – ${status}">
        <span>${mark==="→"?"🎯":mark==="🔒"?"":mark}</span>
        ${state==="locked"?"<b>🔒</b>":""}
      </button>
      <button class="node-caption ${state}" data-les="${i}" ${state==="locked"?"disabled":""}>
        <small>LEKTION ${i+1}</small><strong>${title}</strong><span>${status}</span>
      </button>
    </div>`;
  }).join("");
  const progress=Math.round(d/SECTIONS.length*100);
  $("v").innerHTML=`<section class="course-page">
    ${appNav("learn")}
    <div class="course-path-column">
      <div class="course-toolbar"><button class="course-back" id="course-back-mobile" type="button">← Alle Sprachen</button><span class="course-label">${L.f} ${L.n.toUpperCase()}</span></div>
      <div class="unit-banner"><div><p>ABSCHNITT 1</p><h1>${SECTIONS[d]||"Kurs abgeschlossen"}</h1></div><span>${d}/${SECTIONS.length}</span></div>
      <div class="learning-path">${lessons}</div>
    </div>
    <aside class="learning-sidebar path-sidebar">
      <section class="side-card goal-card"><div class="side-card-title"><b>Tagesziel</b><span>${Math.min(D.xp||0,50)} / 50 XP</span></div><div class="goal-ring"><span>◎</span><b>${Math.round(Math.min((D.xp||0)/50,1)*100)}%</b></div></section>
      <section class="side-card league-card"><div class="side-card-title"><b>Bronze-Liga</b><span>Diese Woche</span></div><p><b>Weiter lernen!</b><br><span class="muted">${d} von 4 Lektionen geschafft</span></p></section>
    </aside>
  </section>`}

// ---------- Lektion
function start(li){const L=LG[C],ws=li<2?[0,1,2,3].map(x=>x+li*4):[0,1,2,3,4,5,6,7],ex=[];
  ws.forEach((k,j)=>{if(li<2){ex.push({t:j%2?"mc1":"mc0",k});ex.push({t:L.l&&j%2===0?"type":"listen",k})}
    else ex.push({t:["mc0","mc1","listen",L.l?"type":"mc0"][(j+li)%4],k})});
  ex.sort(()=>Math.random()-.5);ex.push({t:"match",k:-1,ws:sh(ws).slice(0,4)});
  Lz={li,ex,q:0,hearts:5,xp:0};ren()}
function ltop(){return `<div class="lt"><button class="x" id="quit" aria-label="Beenden">✕</button><div class="prog"><i style="width:${Lz.q/Lz.ex.length*100}%"></i></div><b id="hr">❤️ ${Lz.hearts}</b></div>`}
function ren(){const e=Lz.ex[Lz.q],L=LG[C],k=e.k;Lz.sel=-1;Lz.mode="check";let b="";
  const pool=sh([0,1,2,3,4,5,6,7].filter(x=>x!==k)).slice(0,3);
  const mk=a=>{e.o=sh([k,...pool]);return `<div class="opts">`+e.o.map((x,i)=>`<button class="opt" data-o="${i}">${a[x]}</button>`).join("")+`</div>`};
  if(e.t==="mc0")b=`<h2>Wie heißt das auf ${L.n}?</h2><div class="ask">${DE[k]}</div>${mk(L.w)}`;
  if(e.t==="mc1")b=`<h2>Was bedeutet das?</h2><div class="ask"><button class="spk" data-say="${k}">🔊</button>${L.w[k]}</div>${mk(DE)}`;
  if(e.t==="listen")b=`<h2>Was hörst du?</h2><div class="ask"><button class="spk" data-say="${k}">🔊 Anhören</button></div>${mk(DE)}`;
  if(e.t==="type")b=`<h2>Schreibe auf ${L.n}</h2><div class="ask">${DE[k]}</div><input id="ti" autocomplete="off" aria-label="Antwort">`;
  if(e.t==="match"){e.Lw=sh(e.ws);e.Rw=sh(e.ws);e.n=0;e.sl=e.sr=-1;
    b=`<h2>Finde die Paare</h2><div class="pairs"><div class="opts">${e.Lw.map((x,i)=>`<button class="mt" data-l="${i}">${DE[x]}</button>`).join("")}</div><div class="opts">${e.Rw.map((x,i)=>`<button class="mt" data-r="${i}">${L.w[x]}</button>`).join("")}</div></div>`}
  $("v").innerHTML=ltop()+b;
  e.t==="match"?bar(false):bar(true,"","","Prüfen",true);
  if(e.t==="listen")say(L.w[k],L.s);if(e.t==="type")$("ti").focus();
  saveActiveLesson()}
function check(){if(!Lz||Lz.mode!=="check")return;const e=Lz.ex[Lz.q],L=LG[C],k=e.k;if(e.t!=="type"&&Lz.sel<0)return;let ok,right=e.t==="mc0"||e.t==="type"?L.w[k]:DE[k];
  if(e.t==="type")ok=norm($("ti").value)===norm(L.w[k]);
  else{ok=e.o[Lz.sel]===k;document.querySelectorAll(".opt").forEach((b,i)=>{b.disabled=true;b.classList.remove("sel");if(e.o[i]===k)b.classList.add("ok");else if(i===Lz.sel)b.classList.add("bad")})}
  say(L.w[k],L.s);
  if(ok){Lz.xp+=10;bar(true,"ok","Richtig!","Weiter")}else{Lz.hearts--;$("hr").textContent="❤️ "+Lz.hearts;bar(true,"bad","Richtig wäre: "+right,"Weiter")}
  Lz.mode="next";
  saveActiveLesson()}
function advance(){if(Lz.hearts<=0)return over();Lz.q++;if(Lz.q>=Lz.ex.length)return finish();ren();saveActiveLesson()}
function over(){delete D.activeLesson;save();bar(false);$("v").innerHTML=`<div class="end"><div class="otto">😢</div><h1>Keine Herzen mehr</h1><p class="muted">Otto glaubt an dich. Versuch es nochmal!</p><button class="btn" data-les="${Lz.li}">Nochmal versuchen</button></div>`}
function finish(){bar(false);const t=new Date().toDateString(),y=new Date(Date.now()-864e5).toDateString();
  if(D.last!==t){D.streak=D.last===y?D.streak+1:1;D.last=t}
  D.xp+=Lz.xp;if(done(C)===Lz.li)D.p[C]=Lz.li+1;delete D.activeLesson;save();stats();
  $("v").innerHTML=`<div class="end"><div class="otto">🎉</div><h1>Lektion geschafft!</h1><div class="big">+${Lz.xp} ⭐</div><p>Serie: 🔥 ${D.streak} ${D.streak===1?"Tag":"Tage"}</p><button class="btn" data-back>Weiter</button></div>`}
function tryMatch(){if(!Lz||Lz.mode!=="check")return;const lesson=Lz,e=lesson.ex[lesson.q],L=LG[C];if(e.sl<0||e.sr<0)return;
  const a=document.querySelector(`[data-l="${e.sl}"]`),b=document.querySelector(`[data-r="${e.sr}"]`);
  if(!a||!b||a.disabled||b.disabled)return;
  if(e.Lw[e.sl]===e.Rw[e.sr]){a.classList.add("ok");b.classList.add("ok");a.disabled=true;b.disabled=true;say(L.w[e.Rw[e.sr]],L.s);setTimeout(()=>{if(Lz===lesson){a.classList.add("gone");b.classList.add("gone")}},350);lesson.xp+=5;e.n++;
    if(e.n===e.ws.length){lesson.mode="next";setTimeout(()=>{if(Lz===lesson)bar(true,"ok","Richtig!","Weiter")},450)}}
  else{lesson.hearts--;$("hr").textContent="❤️ "+lesson.hearts;[a,b].forEach(x=>{x.classList.add("shake");setTimeout(()=>{if(Lz===lesson)x.classList.remove("shake")},400)});if(lesson.hearts<=0){lesson.mode="failed";document.querySelectorAll(".mt").forEach(x=>x.disabled=true);setTimeout(()=>{if(Lz===lesson)over()},500)}}
  e.sl=e.sr=-1;document.querySelectorAll(".mt.sel").forEach(x=>x.classList.remove("sel"))}

document.addEventListener("click",ev=>{const b=ev.target.closest("button");if(!b)return;const d=b.dataset;
  if(b.id==="theme")return setTheme(theme==="dark"?"light":"dark");
  if(b.id==="nav-learn"||b.id==="course-back")return home();
  if(b.id==="nav-quiz")return quizPage();
  if(b.id==="nav-rank")return rankPage();
  if(b.id==="nav-profile")return profilePage();
  if(b.id==="quiz-next")return nextQuiz();
  if(b.id==="quiz-restart")return quizPage();
  if(b.id==="profile-home")return home();
  if(b.id==="profile-logout"){save();me=null;ls.set("sw-me",null);return login()}
  if(b.id==="profile-photo-button"){$("profile-photo-input").click();return}
  if(b.id==="profile-photo-remove"){
    delete users[me].avatar;
    ls.set("sw-users",users);
    profilePage();
    return;
  }
  if(d.quizAnswer!==undefined)return answerQuiz(d.quizAnswer);
  if(d.memoryRestart!==undefined)return startMemoryQuiz();
  if(d.memoryCheck==="true")return checkMemoryQuiz();
  if(d.memoryStart!==undefined)return startMemoryQuiz();
  if(b.id==="mode-in")return setAuthMode("login");if(b.id==="mode-reg")return setAuthMode("register");
  if(b.id==="forgot-password")return startPasswordReset();
  if(b.id==="resend-code")return resendCode();
  if(b.id==="resend-reset-code")return resendPasswordResetCode();
  if(b.id==="guest"){if(!users.Gast){users.Gast={h:null,data:{}};ls.set("sw-users",users)}return enter("Gast")}
  if(b.id==="out"){me=null;ls.set("sw-me",null);return login()}
  if(b.id==="logo")return me?home():login();
  if(b.id==="course-back")return home();
  if(b.id==="course-back-mobile")return home();
  if(b.id==="quit"||"back" in d)return C?path(C):home();
  if(d.course)return path(d.course);
  if(d.les!==undefined)return start(+d.les);
  if(d.say!==undefined)return say(LG[C].w[d.say],LG[C].s);
  if(b.id==="main"){if(!Lz)return;if(Lz.mode==="check")return check();if(Lz.mode==="next")return advance();return}
  const e=Lz&&Lz.ex[Lz.q];
  if(d.o!==undefined&&Lz.mode==="check"){Lz.sel=+d.o;document.querySelectorAll(".opt").forEach((x,i)=>x.classList.toggle("sel",i===Lz.sel));$("main").disabled=false}
  if(d.l!==undefined){e.sl=+d.l;document.querySelectorAll("[data-l]").forEach((x,i)=>x.classList.toggle("sel",i===e.sl));tryMatch()}
  if(d.r!==undefined){e.sr=+d.r;document.querySelectorAll("[data-r]").forEach((x,i)=>x.classList.toggle("sel",i===e.sr));tryMatch()}
});
document.addEventListener("submit",async ev=>{
  if(ev.target.id!=="auth-form")return;
  ev.preventDefault();
  $("auth-submit").disabled=true;
  try{
    if(authMode==="register")await doReg();
    else if(authMode==="reset"){
      if(resetStage==="email")await requestPasswordReset();
      else await completePasswordReset();
    }else await doLogin();
  }
  catch(error){$("err").textContent=error.message}
  finally{$("auth-submit").disabled=false}
});
document.addEventListener("input",ev=>{
  if(ev.target.id==="q")home(ev.target.value);
  if(ev.target.id==="ti")$("main").disabled=!ev.target.value.trim();
  if(ev.target.id==="memory-repeat")updateRetention();
  if(ev.target.id==="email"&&pendingEmail&&ev.target.value.trim().toLowerCase()!==pendingEmail){
    pendingEmail=null;
    verificationToken=null;
    $("email").readOnly=false;
    $("verification-group").hidden=true;
    $("verification-code").required=false;
    $("verification-code").value="";
    $("resend-code").hidden=true;
    $("auth-submit").textContent="Code anfordern";
    $("err").textContent="Die E‑Mail-Adresse wurde geändert. Fordere einen neuen Code an.";
  }
});
document.addEventListener("change",ev=>{
  if(ev.target.id==="profile-photo-input")setProfilePhoto(ev.target.files?.[0]);
  if(ev.target.id==="profile-marketing-opt-in"){
    users[me].marketingOptIn=ev.target.checked;
    ls.set("sw-users",users);
  }
});
document.addEventListener("keydown",ev=>{if(ev.key!=="Enter")return;const i=ev.target.id;
  if(i==="ti"&&!$("main").disabled&&Lz.mode==="check")check()});
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden")saveActiveLesson()});
window.addEventListener("beforeunload",saveActiveLesson);
if(me&&users[me])enter(me);else login();