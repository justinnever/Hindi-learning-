const dayTopics = [
  ["Greetings and polite basics", "Start speaking with respectful Hindi greetings and survival phrases."],
  ["People and introductions", "Talk about yourself, people, roles, and relationships."],
  ["Numbers, dates, and time", "Use numbers, dates, days, and meeting-time vocabulary."],
  ["Daily verbs", "Learn common verbs for daily and office actions."],
  ["Questions and answers", "Ask simple questions and give short answers."],
  ["Directions and places", "Talk about places, rooms, travel, and directions."],
  ["Office essentials", "Use Hindi words for office tools, documents, and workspaces."],
  ["Meetings and planning", "Practice Hindi for meetings, agendas, deadlines, and tasks."],
  ["Email and communication", "Learn polite Hindi words for messages, calls, and updates."],
  ["Teamwork and management", "Talk about teamwork, support, feedback, and responsibility."],
  ["Technology and software", "Use Hindi for apps, passwords, data, and common tech work."],
  ["Customer and sales words", "Practice customer, sales, price, and service vocabulary."],
  ["Friendly conversation 1", "Talk casually about daily life, hobbies, and feelings."],
  ["Friendly conversation 2", "Practice invitations, apologies, thanks, and preferences."],
  ["Food, travel, and shopping", "Use Hindi in restaurants, transport, and stores."],
  ["Family and personal life", "Speak about family, home, health, and routines."],
  ["Feelings and opinions", "Express likes, dislikes, agreement, and disagreement."],
  ["Problem solving", "Explain issues, help, delay, confusion, and solutions."],
  ["Job search basics", "Talk about jobs, resumes, companies, and applications."],
  ["Interview practice", "Answer questions about skills, experience, and goals."],
  ["Work responsibilities", "Describe duties, tasks, ownership, and results."],
  ["Salary and benefits", "Discuss salary, leave, benefits, and work conditions."],
  ["Professional behavior", "Use respectful Hindi for requests, decisions, and follow-ups."],
  ["Career growth", "Talk about learning, promotion, goals, and improvement."],
  ["Presentations", "Introduce topics, explain points, and close confidently."],
  ["Leadership language", "Speak about strategy, priorities, risk, and alignment."],
  ["Conflict and negotiation", "Handle disagreement, compromise, and decisions politely."],
  ["Advanced workplace phrases", "Use polished Hindi for formal office communication."],
  ["Revision and fluency", "Review high-frequency words and speak longer sentences."],
  ["Final practice day", "Combine office, friendly, and job Hindi in full conversations."]
];

const vocabularyPool = [
["नमस्ते","namaste","hello / respectful greeting","Basics"],
["धन्यवाद","dhanyavaad","thank you","Basics"],
["कृपया","kripya","please","Basics"],
["जी","jee","yes / respectful particle","Basics"],
["हाँ","haan","yes","Basics"],
["नहीं","nahin","no","Basics"],
["माफ़ कीजिए","maaf kijiye","sorry / excuse me","Basics"],
["स्वागत है","swaagat hai","welcome","Basics"],
["फिर मिलेंगे","phir milenge","see you again","Basics"],
["शुभ प्रभात","shubh prabhaat","good morning","Basics"],
["शुभ रात्रि","shubh raatri","good night","Basics"],
["आप","aap","you respectful","Basics"],
["तुम","tum","you informal","Basics"],
["मैं","main","I","Basics"],
["हम","hum","we","Basics"],
["वह","vah","he / she / that person","Basics"],
["यह","yah","this person / this","Basics"],
["मेरा","mera","my","Basics"],
["आपका","aapka","your respectful","Basics"],
["नाम","naam","name","Basics"],
["मेरा नाम","mera naam","my name","Basics"],
["कैसे हैं","kaise hain","how are you","Basics"],
["ठीक हूँ","theek hoon","I am fine","Basics"],
["बहुत अच्छा","bahut achha","very good","Basics"],
["थोड़ा","thoda","a little","Basics"],
["धीरे","dheere","slowly","Basics"],
["जल्दी","jaldi","quickly","Basics"],
["समझा","samjha","understood","Basics"],
["समझ नहीं आया","samajh nahin aaya","I did not understand","Basics"],
["फिर से","phir se","again","Basics"],
["बोलिए","boliye","please speak","Basics"],
["सुनिए","suniye","please listen","Basics"],
["मदद","madad","help","Basics"],
["ज़रूर","zaroor","sure / definitely","Basics"],
["अभी","abhi","now","Basics"],
["बाद में","baad mein","later","Basics"],
["आज","aaj","today","Time"],
["कल","kal","tomorrow / yesterday","Time"],
["परसों","parson","day after tomorrow / day before yesterday","Time"],
["सुबह","subah","morning","Time"],
["दोपहर","dopahar","afternoon","Time"],
["शाम","shaam","evening","Time"],
["रात","raat","night","Time"],
["समय","samay","time","Time"],
["घंटा","ghanta","hour","Time"],
["मिनट","minute","minute","Time"],
["दिन","din","day","Time"],
["हफ़्ता","hafta","week","Time"],
["महीना","mahina","month","Time"],
["साल","saal","year","Time"],
["सोमवार","somvaar","Monday","Time"],
["मंगलवार","mangalvaar","Tuesday","Time"],
["बुधवार","budhvaar","Wednesday","Time"],
["गुरुवार","guruvaar","Thursday","Time"],
["शुक्रवार","shukravaar","Friday","Time"],
["शनिवार","shanivaar","Saturday","Time"],
["रविवार","ravivaar","Sunday","Time"],
["एक","ek","one","Numbers"],
["दो","do","two","Numbers"],
["तीन","teen","three","Numbers"],
["चार","chaar","four","Numbers"],
["पाँच","paanch","five","Numbers"],
["छह","chhah","six","Numbers"],
["सात","saat","seven","Numbers"],
["आठ","aath","eight","Numbers"],
["नौ","nau","nine","Numbers"],
["दस","das","ten","Numbers"],
["बीस","bees","twenty","Numbers"],
["पचास","pachaas","fifty","Numbers"],
["सौ","sau","hundred","Numbers"],
["हज़ार","hazaar","thousand","Numbers"],
["लाख","laakh","hundred thousand","Numbers"],
["कौन","kaun","who","Questions"],
["क्या","kya","what","Questions"],
["कहाँ","kahaan","where","Questions"],
["कब","kab","when","Questions"],
["क्यों","kyon","why","Questions"],
["कैसे","kaise","how","Questions"],
["कितना","kitna","how much","Questions"],
["कितने","kitne","how many","Questions"],
["कौन सा","kaun sa","which","Questions"],
["क्या आप","kya aap","do you / can you","Questions"],
["मुझे चाहिए","mujhe chahiye","I need","Questions"],
["क्या मतलब","kya matlab","what does it mean","Questions"],
["दफ़्तर","daftar","office","Office"],
["कंपनी","company","company","Office"],
["टीम","team","team","Office"],
["मैनेजर","manager","manager","Office"],
["कर्मचारी","karmachaari","employee","Office"],
["सहकर्मी","sahakarmi","colleague","Office"],
["मालिक","maalik","owner / boss","Office"],
["ग्राहक","graahak","customer","Office"],
["क्लाइंट","client","client","Office"],
["मीटिंग","meeting","meeting","Office"],
["बैठक","baithak","meeting / sitting","Office"],
["एजेंडा","agenda","agenda","Office"],
["रिपोर्ट","report","report","Office"],
["दस्तावेज़","dastaavez","document","Office"],
["फ़ाइल","file","file","Office"],
["फ़ोल्डर","folder","folder","Office"],
["ईमेल","email","email","Office"],
["संदेश","sandesh","message","Office"],
["कॉल","call","call","Office"],
["प्रेज़ेंटेशन","presentation","presentation","Office"],
["प्रोजेक्ट","project","project","Office"],
["काम","kaam","work","Office"],
["कार्य","kaarya","task / work formal","Office"],
["ज़िम्मेदारी","zimmedaari","responsibility","Office"],
["समस्या","samasya","problem","Office"],
["समाधान","samaadhaan","solution","Office"],
["योजना","yojana","plan","Office"],
["लक्ष्य","lakshya","goal / target","Office"],
["समय सीमा","samay seema","deadline","Office"],
["प्राथमिकता","praathamikta","priority","Office"],
["निर्णय","nirnay","decision","Office"],
["अनुमति","anumati","permission","Office"],
["स्वीकृति","sweekriti","approval","Office"],
["प्रतिक्रिया","pratikriya","feedback","Office"],
["सुझाव","sujhaav","suggestion","Office"],
["अपडेट","update","update","Office"],
["स्थिति","sthiti","status / situation","Office"],
["उपलब्ध","upalabdh","available","Office"],
["व्यस्त","vyast","busy","Office"],
["तैयार","taiyaar","ready","Office"],
["पूरा","poora","complete","Office"],
["अधूरा","adhoora","incomplete","Office"],
["शुरू","shuru","start","Office"],
["ख़त्म","khatm","finish","Office"],
["भेजना","bhejna","to send","Verbs"],
["लेना","lena","to take","Verbs"],
["देना","dena","to give","Verbs"],
["बनाना","banana","to make","Verbs"],
["करना","karna","to do","Verbs"],
["कहना","kehna","to say","Verbs"],
["पूछना","poochhna","to ask","Verbs"],
["समझना","samajhna","to understand","Verbs"],
["सीखना","seekhna","to learn","Verbs"],
["सिखाना","sikhana","to teach","Verbs"],
["देखना","dekhna","to see","Verbs"],
["सुनना","sunna","to hear / listen","Verbs"],
["लिखना","likhna","to write","Verbs"],
["पढ़ना","padhna","to read / study","Verbs"],
["बोलना","bolna","to speak","Verbs"],
["मिलना","milna","to meet","Verbs"],
["चलना","chalna","to walk / operate","Verbs"],
["आना","aana","to come","Verbs"],
["जाना","jana","to go","Verbs"],
["रुकना","rukna","to stop / stay","Verbs"],
["खोलना","kholna","to open","Verbs"],
["बंद करना","band karna","to close / turn off","Verbs"],
["शेयर करना","share karna","to share","Verbs"],
["चेक करना","check karna","to check","Verbs"],
["सुधारना","sudharna","to improve / correct","Verbs"],
["बदलना","badalna","to change","Verbs"],
["चुनना","chunna","to choose","Verbs"],
["निर्णय लेना","nirnay lena","to decide","Verbs"],
["मंज़ूर करना","manzoor karna","to approve","Verbs"],
["इंतज़ार करना","intezaar karna","to wait","Verbs"],
["ऑफ़र","offer","offer","Job"],
["नौकरी","naukri","job","Job"],
["पद","pad","position / post","Job"],
["आवेदन","aavedan","application","Job"],
["रिज़्यूमे","resume","resume","Job"],
["साक्षात्कार","saakshaatkaar","interview","Job"],
["अनुभव","anubhav","experience","Job"],
["कौशल","kaushal","skill","Job"],
["योग्यता","yogyata","qualification","Job"],
["वेतन","vetan","salary","Job"],
["लाभ","laabh","benefit","Job"],
["छुट्टी","chhutti","leave / holiday","Job"],
["भूमिका","bhoomika","role","Job"],
["विभाग","vibhaag","department","Job"],
["करियर","career","career","Job"],
["विकास","vikaas","growth / development","Job"],
["प्रशिक्षण","prashikshan","training","Job"],
["नेतृत्व","netritva","leadership","Job"],
["संचार","sanchaar","communication","Job"],
["सहयोग","sahyog","collaboration","Job"],
["कंप्यूटर","computer","computer","Technology"],
["लैपटॉप","laptop","laptop","Technology"],
["मोबाइल","mobile","mobile phone","Technology"],
["इंटरनेट","internet","internet","Technology"],
["वेबसाइट","website","website","Technology"],
["ऐप","app","app","Technology"],
["सॉफ़्टवेयर","software","software","Technology"],
["पासवर्ड","password","password","Technology"],
["डेटा","data","data","Technology"],
["सर्वर","server","server","Technology"],
["नेटवर्क","network","network","Technology"],
["सुरक्षा","suraksha","security","Technology"],
["लॉगिन","login","login","Technology"],
["डाउनलोड","download","download","Technology"],
["अपलोड","upload","upload","Technology"],
["दोस्त","dost","friend","Friendly"],
["घर","ghar","home","Friendly"],
["परिवार","parivaar","family","Friendly"],
["खाना","khaana","food / meal","Friendly"],
["पानी","paani","water","Friendly"],
["चाय","chai","tea","Friendly"],
["कॉफ़ी","coffee","coffee","Friendly"],
["बाज़ार","bazaar","market","Friendly"],
["किताब","kitaab","book","Friendly"],
["फ़िल्म","film","movie","Friendly"],
["संगीत","sangeet","music","Friendly"],
["खुश","khush","happy","Friendly"],
["दुखी","dukhi","sad","Friendly"],
["थका हुआ","thaka hua","tired","Friendly"],
["आराम","aaraam","rest","Friendly"],
["अच्छा","achha","good","Friendly"],
["बुरा","bura","bad","Friendly"],
["नया","naya","new","Friendly"],
["पुराना","purana","old","Friendly"],
["महंगा","mehnga","expensive","Friendly"],
["सस्ता","sasta","cheap / inexpensive","Friendly"],
["पास","paas","near","Places"],
["दूर","door","far","Places"],
["अंदर","andar","inside","Places"],
["बाहर","baahar","outside","Places"],
["ऊपर","oopar","up / above","Places"],
["नीचे","neeche","down / below","Places"],
["दाएँ","daayen","right side","Places"],
["बाएँ","baayen","left side","Places"],
["सीधा","seedha","straight","Places"],
["कमरा","kamra","room","Places"],
["दरवाज़ा","darwaaza","door","Places"],
["कुर्सी","kursi","chair","Places"],
["मेज़","mez","table / desk","Places"],
["गाड़ी","gaadi","vehicle / car","Places"],
["स्टेशन","station","station","Places"],
["हवाई अड्डा","havai adda","airport","Places"],
["कृपया बताइए","kripya bataiye","please tell me","Phrases"],
["मुझे पता नहीं","mujhe pata nahin","I do not know","Phrases"],
["कोई बात नहीं","koi baat nahin","no problem","Phrases"],
["मैं सहमत हूँ","main sahmat hoon","I agree","Phrases"],
["मैं असहमत हूँ","main asahmat hoon","I disagree","Phrases"],
["मुझे लगता है","mujhe lagta hai","I think","Phrases"],
["मेरे हिसाब से","mere hisaab se","in my opinion","Phrases"],
["क्या आप मदद कर सकते हैं","kya aap madad kar sakte hain","can you help","Phrases"],
["मुझे हिंदी आती है","mujhe Hindi aati hai","I know Hindi","Phrases"],
["मुझे हिंदी सीखनी है","mujhe Hindi seekhni hai","I want to learn Hindi","Phrases"]
];

const officeDialogues = [
["नमस्ते, मीटिंग कब है?","namaste, meeting kab hai?","Hello, when is the meeting?"],
["मीटिंग दोपहर तीन बजे है।","meeting dopahar teen baje hai.","The meeting is at 3 p.m."],
["कृपया एजेंडा भेज दीजिए।","kripya agenda bhej dijiye.","Please send the agenda."],
["ज़रूर, मैं अभी भेजता हूँ।","zaroor, main abhi bhejta hoon.","Sure, I will send it now."]
];

const friendlyDialogues = [
["नमस्ते, आप कैसे हैं?","namaste, aap kaise hain?","Hello, how are you?"],
["मैं ठीक हूँ, धन्यवाद।","main theek hoon, dhanyavaad.","I am fine, thank you."],
["क्या आप चाय पीना चाहेंगे?","kya aap chai peena chahenge?","Would you like to drink tea?"],
["हाँ, ज़रूर।","haan, zaroor.","Yes, sure."]
];

const jobDialogues = [
["आपका अनुभव कितना है?","aapka anubhav kitna hai?","How much experience do you have?"],
["मेरे पास तीन साल का अनुभव है।","mere paas teen saal ka anubhav hai.","I have three years of experience."],
["आपकी मुख्य कौशल क्या है?","aapki mukhya kaushal kya hai?","What is your main skill?"],
["मेरी मुख्य कौशल संचार और नेतृत्व है।","meri mukhya kaushal sanchaar aur netritva hai.","My main skills are communication and leadership."]
];

const dayList = document.querySelector("[data-day-list]");
const lesson = document.querySelector("[data-lesson]");
const progressFill = document.querySelector("[data-progress-fill]");
const progressText = document.querySelector("[data-progress-text]");
const progressKey = "hindi-course-progress";

function getProgress() {
  try {
    return JSON.parse(localStorage.getItem(progressKey)) || [];
  } catch {
    return [];
  }
}

function setProgress(items) {
  localStorage.setItem(progressKey, JSON.stringify([...new Set(items)]));
}

function getDayWords(day) {
  const start = ((day - 1) * 37) % vocabularyPool.length;
  const words = [];
  for (let index = 0; index < 50; index += 1) {
    words.push(vocabularyPool[(start + index) % vocabularyPool.length]);
  }
  return words;
}

function renderDayButtons(activeDay) {
  const progress = getProgress();
  dayList.innerHTML = dayTopics.map(([title], index) => {
    const day = index + 1;
    const active = day === activeDay ? " active" : "";
    const done = progress.includes(day) ? " done" : "";
    return `
      <button class="day-button${active}${done}" type="button" data-day="${day}">
        <span class="day-number">${day}</span>
        <span><strong>${title}</strong><small>50 words + conversations</small></span>
      </button>
    `;
  }).join("");
}

function renderProgress() {
  const complete = getProgress().length;
  const percent = Math.round((complete / 30) * 100);
  progressFill.style.width = `${percent}%`;
  progressText.textContent = `${complete} of 30 days complete`;
}

function renderDialogue(lines) {
  return lines.map(([hindi, pronunciation, meaning]) => `
    <div class="dialogue-line">
      <strong>${hindi}</strong><br>
      <span class="pronunciation">${pronunciation}</span><br>
      ${meaning}
    </div>
  `).join("");
}

function renderTable(words, query = "All") {
  const lowerQuery = query.trim().toLowerCase();
  const filtered = words.filter(([hindi, pronunciation, meaning, category]) => {
    const text = `${hindi} ${pronunciation} ${meaning} ${category}`.toLowerCase();
    return lowerQuery === "" || text.includes(lowerQuery);
  });

  return `
    <p><strong>${filtered.length}</strong> of <strong>${words.length}</strong> daily vocabulary items shown</p>
    <div class="vocab-table">
      <table>
        <thead>
          <tr>
            <th>No.</th>
            <th>Hindi</th>
            <th>Pronunciation</th>
            <th>English Meaning</th>
            <th>Category</th>
          </tr>
        </thead>
        <tbody>
          ${filtered.map(([hindi, pronunciation, meaning, category], index) => `
            <tr>
              <td>${index + 1}</td>
              <td class="hindi">${hindi}</td>
              <td class="pronunciation">${pronunciation}</td>
              <td>${meaning}</td>
              <td>${category}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function renderLesson(day) {
  const [title, description] = dayTopics[day - 1];
  const words = getDayWords(day);
  lesson.innerHTML = `
    <div class="lesson-header">
      <div>
        <span class="eyebrow">Day ${day}</span>
        <h2>${title}</h2>
        <p class="lead">${description}</p>
      </div>
      <span class="tag">50 words</span>
    </div>

    <div class="panel">
      <h3>How to practice today</h3>
      <ol>
        <li>Read the Hindi word.</li>
        <li>Say the English-letter pronunciation aloud three times.</li>
        <li>Read the English meaning.</li>
        <li>Use 5 words in your own sentence.</li>
        <li>Practice the three conversations aloud.</li>
      </ol>
    </div>

    <div class="panel">
      <h3>Daily Vocabulary</h3>
      <div class="vocab-tools">
        <input type="search" data-search placeholder="Search today's 50 words" aria-label="Search today's words">
        <select data-filter aria-label="Quick category filter">
          <option value="">All words</option>
          <option value="Office">Office</option>
          <option value="Job">Job</option>
          <option value="Friendly">Friendly</option>
          <option value="Technology">Technology</option>
          <option value="Phrases">Phrases</option>
        </select>
      </div>
      <div data-table>${renderTable(words)}</div>
    </div>

    <div class="conversation-grid">
      <section class="conversation-card">
        <h3>Office Conversation</h3>
        <div class="dialogue">${renderDialogue(officeDialogues)}</div>
      </section>
      <section class="conversation-card">
        <h3>Friendly Conversation</h3>
        <div class="dialogue">${renderDialogue(friendlyDialogues)}</div>
      </section>
      <section class="conversation-card">
        <h3>Job Conversation</h3>
        <div class="dialogue">${renderDialogue(jobDialogues)}</div>
      </section>
    </div>

    <div class="panel">
      <h3>Daily Speaking Test</h3>
      <ol>
        <li>Introduce yourself in Hindi using at least 5 words from today's list.</li>
        <li>Say one office sentence, one friendly sentence, and one job sentence.</li>
        <li>Record yourself for 2 minutes and listen for pronunciation.</li>
      </ol>
      <div class="button-row">
        <button class="button" type="button" data-complete="${day}">Mark Day ${day} Complete</button>
        <button class="button secondary" type="button" data-prev>Previous</button>
        <button class="button secondary" type="button" data-next>Next</button>
      </div>
    </div>
  `;

  const search = lesson.querySelector("[data-search]");
  const filter = lesson.querySelector("[data-filter]");
  const table = lesson.querySelector("[data-table]");

  function updateDailyTable() {
    const searchValue = search.value;
    const filterValue = filter.value;
    const query = [searchValue, filterValue].filter(Boolean).join(" ");
    table.innerHTML = renderTable(words, query);
  }

  search.addEventListener("input", updateDailyTable);
  filter.addEventListener("change", updateDailyTable);
  renderDayButtons(day);
  renderProgress();
}

dayList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-day]");
  if (!button) {
    return;
  }
  renderLesson(Number(button.dataset.day));
  lesson.scrollIntoView({ behavior: "smooth", block: "start" });
});

lesson.addEventListener("click", (event) => {
  const completeButton = event.target.closest("[data-complete]");
  if (completeButton) {
    const day = Number(completeButton.dataset.complete);
    const progress = getProgress();
    progress.push(day);
    setProgress(progress);
    renderLesson(day);
    return;
  }

  const active = document.querySelector(".day-button.active");
  const currentDay = Number(active?.dataset.day || 1);

  if (event.target.closest("[data-prev]")) {
    renderLesson(Math.max(1, currentDay - 1));
  }

  if (event.target.closest("[data-next]")) {
    renderLesson(Math.min(30, currentDay + 1));
  }
});

renderDayButtons(1);
renderLesson(1);
