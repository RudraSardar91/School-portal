// ==========================================
// FIREBASE CLOUD DATABASE SETUP (Rudra Admin)
// ==========================================
const firebaseConfig = {
    apiKey: "AIzaSyCMkOWz5XfmhsHp48wOhvgj_0v0b700DG8",
    authDomain: "admin-portal-b7c76.firebaseapp.com",
    databaseURL: "https://admin-portal-b7c76-default-rtdb.firebaseio.com",
    projectId: "admin-portal-b7c76",
    storageBucket: "admin-portal-b7c76.firebasestorage.app",
    messagingSenderId: "23197614932",
    appId: "1:23197614932:web:bf531dbb7c51ae3281fec1"
};

// ফায়ারবেস ক্লাউড ইঞ্জিন চালু করা হলো
firebase.initializeApp(firebaseConfig);
const database = firebase.database();
// ==========================================

// ১২৪০ জন ছাত্রছাত্রীর ডামি ডেটাবেস তৈরি করার লুপ
window.addEventListener('load', function() {
    const firstNamesM = ["অয়ন", "রাহুল", "সায়ন", "বিকাশ", "কৌশিক", "সুমন", "দেবরাজ", "রোহিত", "মনোজ", "আরিফ", "সৌরভ", "বিশাল", "অক্ষয়", "শুভম", "তনয়", "প্রতীক", "গৌরব", "রণিত", "বিক্রম", "ইমরান", "সুকান্ত", "দীপঙ্কর", "মন্টু", "সাগর", "অমিত", "সমীর", "অরিন্দম"];
    const firstNamesF = ["শ্রেয়া", "রিতিকা", "অদিতি", "সুস্মিতা", "নবনীতা", "পূজা", "অঞ্জলি", "সুনীতা", "রেশমি", "দিশা", "রিয়া", "নেহা", "ইশিতা", "বৃষ্টি", "সঞ্জনা", "পাপিয়া", "শ্রেয়সী", "জলি", "ফারহানা", "লিপি", "রীতা", "অনিমা", "প্রিয়া", "তানিয়া", "স্বাতী"];
    const lastNamesList = ["মুখার্জী", "দাস", "সেন", "বোস", "কর্মকার", "মিশ্র", "পাত্র", "রায়", "সাহা", "হালদার", "ঘোষ", "চক্রবর্তী", "মল্লিক", "পাসোয়ান", "বিশ্বাস", "বাউড়ি", "প্রামাণিক", "খাতুন", "সেখ", "সেনগুপ্ত", "পাল", "মন্ডল", "গুপ্তা", "শর্মা", "সিং", "গুহ", "মিত্র", "দে", "সরকার", "আলী", "সর্দার"];
    const sectionList = ["একাদশ (বিজ্ঞান)", "একাদশ (কলা)", "একাদশ (বাণিজ্য)", "দ্বাদশ (বিজ্ঞান)", "দ্বাদশ (কলা)", "দ্বাদশ (বাণিজ্য)"];

    let allStudentsHTML = '';
    for(let i=1; i<=1240; i++) {
        let isMale = Math.random() > 0.5;
        let fName = isMale ? firstNamesM[Math.floor(Math.random() * firstNamesM.length)] : firstNamesF[Math.floor(Math.random() * firstNamesF.length)];
        let lName = lastNamesList[Math.floor(Math.random() * lastNamesList.length)];
        let fullName = fName + " " + lName;
        let gender = isMale ? "ছেলে" : "মেয়ে";
        let age = Math.floor(Math.random() * 3) + 16; 
        let section = sectionList[Math.floor(Math.random() * sectionList.length)];
        let rollStr = i.toString().padStart(4, '0');
        let phone = "9" + Math.floor(Math.random() * 900000000 + 100000000); 

        allStudentsHTML += `<tr><td>#ST-2026-${rollStr}</td><td>${fullName}</td><td>${gender}</td><td>${age}</td><td>${section}</td><td>${phone}</td></tr>`;
    }
    
    let dbElement = document.getElementById('fullStudentDatabase');
    if (dbElement) {
        dbElement.innerHTML = allStudentsHTML;
    }
});

function exportTableToExcel(tableID, filename = ''){
    var downloadLink;
    var dataType = 'application/vnd.ms-excel';
    var tableSelect = document.getElementById(tableID);
    var tableHTML = tableSelect.outerHTML.replace(/ /g, '%20');
    
    filename = filename ? filename + '.xls' : 'excel_data.xls';
    downloadLink = document.createElement("a");
    document.body.appendChild(downloadLink);
    
    if(navigator.msSaveOrOpenBlob){
        var blob = new Blob(['\ufeff', tableHTML], { type: dataType });
        navigator.msSaveOrOpenBlob( blob, filename);
    } else {
        downloadLink.href = 'data:' + dataType + ', ' + tableHTML;
        downloadLink.download = filename;
        downloadLink.click();
    }
}

function searchStudent() {
    let input = document.getElementById('searchInput').value.toLowerCase();
    let table = document.getElementById('fullStudentDatabase');
    let rows = table.getElementsByTagName('tr');

    for (let i = 0; i < rows.length; i++) {
        let roll = rows[i].getElementsByTagName('td')[0].textContent.toLowerCase();
        let name = rows[i].getElementsByTagName('td')[1].textContent.toLowerCase();
        if (name.includes(input) || roll.includes(input)) {
            rows[i].style.display = "";
        } else {
            rows[i].style.display = "none";
        }
    }
}

// ==========================================
// নতুন Secure Vault অ্যানিমেশন সহ লগইন সিস্টেম
// ==========================================
function startLogin() {
    let pass = document.getElementById("adminPassword").value;
    
    if (pass === "9163966795") {
        // ১. ইনপুট বক্স লুকিয়ে Verifying অপশন চালু করা
        document.getElementById('input-section').style.display = 'none';
        document.getElementById('verify-section').style.display = 'block';

        let progressValue = document.querySelector('.progress-value');
        let circularProgress = document.querySelector('.circular-progress');

        let progressStartValue = 0;
        let progressEndValue = 100;
        let speed = 20; // কত স্পিডে গোলটা ঘুরবে

        // ২. প্রোগ্রেস বার ঘোরানোর লুপ
        let progress = setInterval(() => {
            progressStartValue++;
            progressValue.textContent = `${progressStartValue}%`;
            circularProgress.style.background = `conic-gradient(#ff00ff ${progressStartValue * 3.6}deg, rgba(255,255,255,0.05) 0deg)`;

            // ৩. ১০০% হলে ড্যাশবোর্ডে ঢোকা
            if (progressStartValue == progressEndValue) {
                clearInterval(progress);
                
                setTimeout(() => {
                    document.getElementById('landing').classList.remove('active');
                    document.getElementById('dashboard').classList.add('active');
                    document.getElementById('adminPassword').value = "";
                    
                    // পরে লগ আউট করলে যাতে আবার প্রথম থেকে দেখায় তার জন্য রিসেট
                    document.getElementById('input-section').style.display = 'block';
                    document.getElementById('verify-section').style.display = 'none';
                    progressValue.textContent = "0%";
                    circularProgress.style.background = `conic-gradient(#ff00ff 0deg, rgba(255,255,255,0.05) 0deg)`;

                    setTimeout(() => { animateCounter('main-student', 1240, false); }, 100); 
                    setTimeout(() => { animateCounter('attendance-counter', 92, true); }, 300);
                    renderChart(); 
                }, 500); // ১০০% হওয়ার পর আধ সেকেন্ড ওয়েট করবে
            }
        }, speed);

    } else {
        alert("ভুল এডমিন পাসওয়ার্ড! দয়া করে সঠিক নম্বরটি দিন।");
    }
}

function logout() {
    document.getElementById('dashboard').classList.remove('active');
    document.getElementById('landing').classList.add('active');
    switchPanel('overviewPanel', 'menu-overview');
}

function switchPanel(panelId, menuId) {
    document.querySelectorAll('.panel-section').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.menu-item').forEach(el => el.classList.remove('active'));
    
    document.getElementById(panelId).classList.add('active');
    document.getElementById(menuId).classList.add('active');
}

function changeTheme(themeName) {
    document.body.setAttribute('data-theme', themeName);
}

function openModal() { document.getElementById('studentModal').style.display = 'flex'; }
function closeModal() { document.getElementById('studentModal').style.display = 'none'; }


// ==========================================
// ১. ক্লাউডে নতুন স্টুডেন্ট সেভ করা (ফায়ারবেস রিয়েল-টাইম)
// ==========================================
function saveStudent() {
    let name = document.getElementById('studentName').value;
    let subject = document.getElementById('studentSubject').value;
    if (name.trim() === "") { alert("দয়া করে স্টুডেন্টের নাম লিখুন!"); return; }

    // ডেটা সরাসরি গুগলের সার্ভারে পাঠানো হচ্ছে
    let newStudentRef = database.ref('admissions_2026').push();
    newStudentRef.set({
        studentName: name,
        studentSubject: subject,
        timestamp: firebase.database.ServerValue.TIMESTAMP
    });

    document.getElementById('studentName').value = "";
    closeModal();
}

// ==========================================
// ২. ক্লাউড থেকে রিয়েল-টাইমে ডেটা পড়া (সব ফোনে সিঙ্ক হবে)
// ==========================================
function loadSavedStudents() {
    let table = document.getElementById('studentTableBody');
    if(!table) return;

    // ক্লাউড ডেটাবেসে পরিবর্তন হলেই এই ফাংশন নিজে থেকে চলবে
    database.ref('admissions_2026').on('value', function(snapshot) {
        
        // ডিফল্ট দুটো ডামি স্টুডেন্ট যাতে ডিলিট না হয়ে যায়
        let defaultRows = `
            <tr><td>#ST-2026-01</td><td>অয়ন মুখার্জী</td><td>একাদশ (বিজ্ঞান)</td><td><button class="btn-delete" onclick="deleteStudent('default1')"><i class="fa-solid fa-trash"></i></button></td></tr>
            <tr><td>#ST-2026-02</td><td>শ্রেয়া দাস</td><td>একাদশ (কলা)</td><td><button class="btn-delete" onclick="deleteStudent('default2')"><i class="fa-solid fa-trash"></i></button></td></tr>
        `;
        table.innerHTML = defaultRows;
        
        let data = snapshot.val();
        if(data) {
            let studentsArray = Object.keys(data).map(key => ({
                id: key,
                ...data[key]
            }));
            
            // নতুন অ্যাড করা স্টুডেন্টগুলো ওপরের দিকে দেখানোর জন্য
            studentsArray.reverse().forEach(function(student) {
                let newRow = table.insertRow(0);
                // এখান থেকে নীল রঙের স্টাইলটা সরিয়ে দেওয়া হয়েছে, এখন সব সাধারণ কালারে আসবে
                newRow.innerHTML = `<td>#ST-2026-NEW</td><td>${student.studentName}</td><td>${student.studentSubject}</td><td><button class="btn-delete" onclick="deleteStudent('${student.id}')"><i class="fa-solid fa-trash"></i></button></td>`;
            });
        }
    });
}
// পেজ লোড হলেই ক্লাউড ডেটাবেস চেক করবে
window.addEventListener('load', loadSavedStudents);

// ==========================================
// ৩. ক্লাউড থেকে ডেটা ডিলিট করা
// ==========================================
function deleteStudent(id) {
    if (confirm("আপনি কি সত্যিই এই ডেটা ডিলিট করতে চান? (সব ডিভাইস থেকে মুছে যাবে)")) {
        if(id === 'default1' || id === 'default2') {
            alert("এই ডিফল্ট ডেটা ডিলিট করা যাবে না। নতুন অ্যাড করা ডেটা ডিলিট করে দেখুন।");
            return;
        }
        // ফায়ারবেস থেকে ডেটা মুছে ফেলা হচ্ছে
        database.ref('admissions_2026/' + id).remove();
    }
}


// ==========================================
// মারাত্মক এডভান্স ডুয়েল-কোর ইঞ্জিন (ভয়েস এআই সহ)
// ==========================================
let lastSpokenTime = ""; 

function startHUDClock() {
    function speakTime(text) {
        let speech = new SpeechSynthesisUtterance(text);
        speech.lang = 'bn-IN'; 
        speech.rate = 0.9;
        window.speechSynthesis.speak(speech);
    }

    setInterval(() => {
        let ms = new Date().getMilliseconds();
        let msElement = document.getElementById('hud-msec');
        if(msElement) msElement.innerText = ms.toString().padStart(3, '0');
    }, 50);

    setInterval(() => {
        let now = new Date();
        let h = now.getHours();
        let m = now.getMinutes();
        let s = now.getSeconds();
        let ampm = h >= 12 ? 'PM' : 'AM';
        
        let hour12 = h % 12 || 12;

        let hrEl = document.getElementById('hud-hr');
        let minEl = document.getElementById('hud-min');
        let secEl = document.getElementById('hud-sec');
        let ampmEl = document.getElementById('hud-ampm');
        let fillEl = document.getElementById('hud-sec-fill');
        let dateEl = document.getElementById('hud-date');

        if(hrEl) hrEl.innerText = hour12.toString().padStart(2, '0');
        if(minEl) minEl.innerText = m.toString().padStart(2, '0');
        if(secEl) secEl.innerText = s.toString().padStart(2, '0');
        if(ampmEl) ampmEl.innerText = ampm;

        let secPercentage = (s / 59) * 100;
        if(fillEl) fillEl.style.width = secPercentage + '%';

        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        if(dateEl) dateEl.innerText = now.toLocaleDateString('en-IN', options);

        let currentKey = h + ":" + m; 
        
        if ((m === 0 || m === 30) && lastSpokenTime !== currentKey) {
            let banglaTimes = {1: 'একটা', 2: 'দুটো', 3: 'তিনটে', 4: 'চারটে', 5: 'পাঁচটা', 6: 'ছটা', 7: 'সাতটা', 8: 'আটটা', 9: 'নটা', 10: 'দশটা', 11: 'এগারোটা', 12: 'বারোটা'};

            if (m === 0) {
                speakTime(`রুদ্র স্যার, এখন ঠিক ${banglaTimes[hour12]} বাজে।`);
            } else {
                let halfText = (hour12 === 1) ? "দেড়টা" : (hour12 === 2) ? "আড়াইটে" : `সাড়ে ${banglaTimes[hour12]}`;
                speakTime(`রুদ্র স্যার, এখন ${halfText} বাজে।`);
            }
            
            lastSpokenTime = currentKey; 
        }

    }, 1000);
}

window.addEventListener('load', startHUDClock);

function animateCounter(id, targetNum, isPercentage) {
    let currentNum = 0;
    let speed = targetNum > 100 ? 15 : 30; 
    let element = document.getElementById(id);
    if(!element) return;
    
    let timer = setInterval(function() {
        currentNum += (targetNum > 100 ? 15 : 1); 
        
        if(currentNum >= targetNum) {
            currentNum = targetNum;
            clearInterval(timer);
        }
        
        let formattedNum = currentNum.toString();
        
        if(targetNum === 1240 && currentNum >= 1000) {
            formattedNum = "1," + formattedNum.substring(1);
        }
        
        element.innerText = formattedNum + (isPercentage ? "%" : "");
    }, speed);
}

window.addEventListener('load', function() {
    setTimeout(function() {
        let preloader = document.getElementById('cyber-preloader');
        if (preloader) {
            preloader.style.display = 'none';
        }
    }, 2500); 
});

// লাইভ ডেটা চার্ট রেন্ডারিং ও অ্যাডমিন অ্যাপ সিঙ্ক (১২ মাস)
let feesChartInstance = null;
let defaultFeesData = [15000, 22000, 18000, 25400, 21000, 28000, 19500, 23000, 27000, 20000, 24500, 30000];

function renderChart() {
    const canvas = document.getElementById('feesChart');
    if (!canvas) return;

    if (feesChartInstance) {
        feesChartInstance.destroy();
    }

    const ctx = canvas.getContext('2d');
    feesChartInstance = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['জানু', 'ফেব্রু', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টে', 'অক্টো', 'নভে', 'ডিসে'],
            datasets: [{
                label: 'কালেকশন (৳)',
                data: [...defaultFeesData],
                backgroundColor: '#3b82f6',
                borderRadius: 6,
                hoverBackgroundColor: '#2563eb'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                y: { beginAtZero: true, ticks: { color: '#94a3b8' }, grid: { color: 'rgba(148, 163, 184, 0.1)' } },
                x: { ticks: { color: '#94a3b8', font: { weight: 'bold' } }, grid: { display: false } }
            },
            animation: { duration: 1500, easing: 'easeOutQuart' }
        }
    });

    // ফায়ারবেস থেকে লাইভ ফিজ ডেটা সিঙ্ক করা
    database.ref('site_settings/fees_data').on('value', function(snapshot) {
        let liveFees = snapshot.val();
        if (liveFees && feesChartInstance) {
            let updatedData = [...defaultFeesData];
            Object.keys(liveFees).forEach(monthIdx => {
                updatedData[Number(monthIdx)] = Number(liveFees[monthIdx]);
            });
            feesChartInstance.data.datasets[0].data = updatedData;
            feesChartInstance.update();
        }
    });
}

// ==========================================
// অ্যাডমিন কন্ট্রোল অ্যাপ সিঙ্ক (লক ও নোটিশ)
// ==========================================
window.addEventListener('load', function() {
    // ১. ওয়েবসাইট লক (Maintenance Mode) চেক
    database.ref('site_settings/maintenance').on('value', function(snapshot) {
        let overlay = document.getElementById('maintenanceOverlay');
        if (overlay) {
            overlay.style.display = (snapshot.val() === true) ? 'flex' : 'none';
        }
    });

    // ২. লাইভ নোটিশ বোর্ড চেক
    database.ref('site_settings/notice').on('value', function(snapshot) {
        let notice = snapshot.val();
        let bar = document.getElementById('liveNoticeBar');
        let textEl = document.getElementById('liveNoticeText');
        if (bar && textEl) {
            if (notice && notice.trim() !== "") {
                textEl.innerText = "📢 জরুরি নোটিশ: " + notice;
                bar.style.display = 'block';
            } else {
                bar.style.display = 'none';
            }
        }
    });
});


// ==========================================
// ইউজার লগইন ও রেজিস্টার (OTP Simulation Engine)
// ==========================================
let generatedOTP = ""; // ডেমো ওটিপি স্টোর করার জন্য

function openUserAuth(type) {
    document.getElementById('userAuthModal').style.display = 'flex';
    switchAuthView(type);
}

function closeUserAuth() {
    document.getElementById('userAuthModal').style.display = 'none';
    // ফর্ম রিসেট করা
    document.getElementById('rName').value = "";
    document.getElementById('rPhone').value = "";
    document.getElementById('rPass').value = "";
    document.getElementById('rOtp').value = "";
    document.getElementById('otpInputArea').style.display = 'none';
    document.getElementById('btnSendOtp').style.display = 'block';
    document.getElementById('btnVerifyOtp').style.display = 'none';
}

function switchAuthView(type) {
    if (type === 'login') {
        document.getElementById('userLoginForm').style.display = 'block';
        document.getElementById('userRegisterForm').style.display = 'none';
    } else {
        document.getElementById('userLoginForm').style.display = 'none';
        document.getElementById('userRegisterForm').style.display = 'block';
    }
}

function sendSimulatedOTP() {
    let phone = document.getElementById('rPhone').value;
    let name = document.getElementById('rName').value;
    let pass = document.getElementById('rPass').value;

    if(name === "" || phone === "" || pass === "") {
        alert("দয়া করে নাম, ফোন নম্বর এবং পাসওয়ার্ড পূরণ করুন!");
        return;
    }
    
    if(phone.length < 10) {
        alert("সঠিক 10-ডিজিটের ফোন নম্বর দিন!");
        return;
    }

    // 4-ডিজিটের র‍্যান্ডম OTP তৈরি করা
    generatedOTP = Math.floor(1000 + Math.random() * 9000).toString();
    
    // পোর্টফোলিও দেখানোর জন্য ফোনে SMS আসার মতো অ্যালার্ট
    alert(`[Rudra 91 SMS Service]\nআপনার ফোন নম্বর ${phone} এর ভেরিফিকেশন কোড (OTP) হলো: ${generatedOTP}\n\nদয়া করে এটি কাউকে শেয়ার করবেন না।`);

    // ফর্মের ভিউ চেঞ্জ করা
    document.getElementById('otpInputArea').style.display = 'block';
    document.getElementById('btnSendOtp').style.display = 'none';
    document.getElementById('btnVerifyOtp').style.display = 'block';
}

function verifyAndRegister() {
    let enteredOtp = document.getElementById('rOtp').value;
    
    if (enteredOtp === generatedOTP) {
        let phone = document.getElementById('rPhone').value;
        let pass = document.getElementById('rPass').value;
        let name = document.getElementById('rName').value;
        
        localStorage.setItem('userPhone', phone);
        localStorage.setItem('userPass', pass);
        localStorage.setItem('userName', name);

        logSecurityEvent("NEW_REGISTER", "নতুন ইউজার রেজিস্টার করেছে: " + name + " (" + phone + ")");

        // রেজিস্টার ফর্ম লুকিয়ে সাকসেস অ্যানিমেশন দেখানো
        document.getElementById('userRegisterForm').style.display = 'none';
        document.getElementById('successAnimation').style.display = 'block';
        document.getElementById('successText').innerText = "অ্যাকাউন্ট তৈরি হয়েছে!";

        // ৩ সেকেন্ড অ্যানিমেশন চলার পর লগইন ফর্মে নিয়ে যাবে
        setTimeout(() => {
            document.getElementById('successAnimation').style.display = 'none';
            switchAuthView('login');
        }, 3000);

    } else {
        alert("❌ ভুল OTP! দয়া করে সঠিক কোডটি দিন।");
    }
}

function processUserLogin() {
    let inputPhone = document.getElementById('lPhone').value;
    let inputPass = document.getElementById('lPass').value;

    let savedPhone = localStorage.getItem('userPhone');
    let savedPass = localStorage.getItem('userPass');

    if (inputPhone === savedPhone && inputPass === savedPass) {
        let savedName = localStorage.getItem('userName');

        logSecurityEvent("USER_LOGIN", savedName + " পোর্টালে লগইন করেছে।"); // <--- শুধু এই লাইনটা এখানে বসাবে

        
        // লগইন ফর্ম লুকিয়ে সাকসেস অ্যানিমেশন দেখানো
        document.getElementById('userLoginForm').style.display = 'none';
        document.getElementById('successAnimation').style.display = 'block';
        document.getElementById('successText').innerText = `স্বাগতম ${savedName}!`;

        // ৩ সেকেন্ড পুতুলের অ্যানিমেশন চলার পর ড্যাশবোর্ড খুলবে
        setTimeout(() => {
            closeUserAuth(); // পপ-আপ বন্ধ হবে
            document.getElementById('successAnimation').style.display = 'none';
            document.getElementById('userLoginForm').style.display = 'block'; // পরের বারের জন্য রিসেট
        }, 3000);

    } else {
        alert("❌ ভুল ফোন নম্বর বা পাসওয়ার্ড! আপনি যে পাসওয়ার্ড দিয়ে রেজিস্টার করেছিলেন, সেটাই দিন।");
    }
}

// ==========================================
// ফিচার ৩: Real-time Presence & Security Audit Log
// ==========================================

// ১. লাইভ অনলাইন ইউজার ট্র্যাকার (Firebase onDisconnect লজিক)
const connectedRef = database.ref('.info/connected');
const onlineUsersRef = database.ref('site_analytics/online_users');

connectedRef.on('value', function(snap) {
    if (snap.val() === true) {
        const myCon = onlineUsersRef.push();
        // ইউজার ট্যাব কাটলে বা নেট বন্ধ করলেই অটোমেটিক রিমুভ হবে
        myCon.onDisconnect().remove();
        myCon.set({
            joinedAt: firebase.database.ServerValue.TIMESTAMP
        });
    }
});

// ২. সিকিউরিটি অডিট লগ সেভ করার ফাংশন
function logSecurityEvent(actionType, details) {
    const now = new Date().toLocaleString('bn-BD', { 
        hour: '2-digit', minute: '2-digit', second: '2-digit', day: '2-digit', month: 'short' 
    });
    database.ref('site_analytics/audit_logs').push({
        action: actionType,
        details: details,
        time: now
    });
}

// ==========================================
// ফিচার ৪: স্টুডেন্ট সাপোর্ট টিকিটিং সিস্টেম
// ==========================================
function openSupportModal() {
    document.getElementById('supportModal').style.display = 'flex';
    loadPublicTickets();
}

function closeSupportModal() {
    document.getElementById('supportModal').style.display = 'none';
}

function submitSupportTicket() {
    let name = document.getElementById('ticketName').value.trim();
    let msg = document.getElementById('ticketMsg').value.trim();
    if (!name || !msg) { alert("নাম এবং সমস্যা দুটোই লিখুন!"); return; }

    let ticketId = "TKT-" + Math.floor(1000 + Math.random() * 9000);
    database.ref('site_support/tickets').push({
        ticketId: ticketId,
        name: name,
        message: msg,
        status: "Pending",
        reply: "",
        time: new Date().toLocaleTimeString('bn-BD', { hour: '2-digit', minute: '2-digit' })
    });

    logSecurityEvent("NEW_TICKET", `${name} একটি সাপোর্ট টিকিট (${ticketId}) পাঠিয়েছে।`);
    document.getElementById('ticketMsg').value = "";
    alert("✅ আপনার টিকিট (" + ticketId + ") অ্যাডমিনের কাছে পাঠানো হয়েছে!");
}

function loadPublicTickets() {
    database.ref('site_support/tickets').limitToLast(5).on('value', snap => {
        let box = document.getElementById('publicTicketList');
        if (!box) return;
        box.innerHTML = "";
        let data = snap.val();
        if (data) {
            Object.keys(data).reverse().forEach(key => {
                let t = data[key];
                let badgeColor = t.status === "Resolved" ? "#22c55e" : "#facc15";
                box.innerHTML += `
                    <div style="background: #090a0f; border: 1px solid #1f2937; padding: 10px; border-radius: 8px;">
                        <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
                            <b style="color: #38bdf8;">${t.name} <small>(${t.ticketId})</small></b>
                            <span style="color: ${badgeColor}; font-size: 11px; font-weight: bold;">● ${t.status}</span>
                        </div>
                        <p style="color: #e2e8f0; margin-bottom: 6px;">${t.message}</p>
                        ${t.reply ? `<div style="background: rgba(34,197,94,0.1); border-left: 3px solid #22c55e; padding: 6px 8px; color: #86efac; font-size: 12px;"><b>অ্যাডমিন রিপ্লাই:</b> ${t.reply}</div>` : ''}
                    </div>`;
            });
        } else {
            box.innerHTML = `<p style="color: #64748b;">কোনো টিকিট নেই।</p>`;
        }
    });
}

// ==========================================
// ড্র্যাগেবল সাপোর্ট বাটন (পজিশন অটো-সেভ সহ)
// ==========================================
window.addEventListener('load', function(){
    const btn = document.getElementById('floatingSupportBtn');
    if (!btn) return;

    // আগে সেভ করা পজিশন থাকলে লোড করা
    const savedPos = JSON.parse(localStorage.getItem('supportBtnPos'));
    if (savedPos) {
        btn.style.left = savedPos.left;
        btn.style.top = savedPos.top;
        btn.style.right = 'auto';
        btn.style.bottom = 'auto';
    }

    let isDragging = false, hasMoved = false;
    let startX, startY, initialLeft, initialTop;

    function startDrag(e) {
        isDragging = true;
        hasMoved = false;
        btn.style.cursor = 'grabbing';

        const clientX = e.type.includes('touch') ? e.touches[0].clientX : e.clientX;
        const clientY = e.type.includes('touch') ? e.touches[0].clientY : e.clientY;
        const rect = btn.getBoundingClientRect();

        startX = clientX;
        startY = clientY;
        initialLeft = rect.left;
        initialTop = rect.top;
    }

    function onDrag(e) {
        if (!isDragging) return;
        const clientX = e.type.includes('touch') ? e.touches[0].clientX : e.clientX;
        const clientY = e.type.includes('touch') ? e.touches[0].clientY : e.clientY;

        const dx = clientX - startX;
        const dy = clientY - startY;

        if (Math.abs(dx) > 5 || Math.abs(dy) > 5) {
            hasMoved = true;
            let newLeft = Math.max(10, Math.min(window.innerWidth - btn.offsetWidth - 10, initialLeft + dx));
            let newTop = Math.max(10, Math.min(window.innerHeight - btn.offsetHeight - 10, initialTop + dy));

            btn.style.left = newLeft + 'px';
            btn.style.top = newTop + 'px';
            btn.style.right = 'auto';
            btn.style.bottom = 'auto';
        }
    }

    function endDrag() {
        if (!isDragging) return;
        isDragging = false;
        btn.style.cursor = 'grab';

        if (hasMoved) {
            // নতুন পজিশন পারমানেন্ট সেভ করা
            localStorage.setItem('supportBtnPos', JSON.stringify({
                left: btn.style.left,
                top: btn.style.top
            }));
        } else {
            // না সরিয়ে শুধু ক্লিক করলে সাপোর্ট মোডাল খুলবে
            openSupportModal();
        }
    }

    // পিসি (মাউস) ইভেন্ট
    btn.addEventListener('mousedown', startDrag);
    window.addEventListener('mousemove', onDrag);
    window.addEventListener('mouseup', endDrag);

    // মোবাইল (টাচ) ইভেন্ট
    btn.addEventListener('touchstart', startDrag, { passive: true });
    window.addEventListener('touchmove', onDrag, { passive: true });
    window.addEventListener('touchend', endDrag);
});

// ==========================================
// ফিচার ৫: Global Broadcast Alert + Auto-Unlock AI Voice
// ==========================================
let currentBroadcastId = null;
let pendingAudioData = null;

function playBroadcastChime() {
    try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        const ctx = new AudioCtx();
        if (ctx.state === 'suspended') {
            return false; // ব্রাউজার অটোপ্লে আটকে দিয়েছে
        }
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(587.33, ctx.currentTime); // D5
        osc.frequency.setValueAtTime(880, ctx.currentTime + 0.15); // A5

        gain.gain.setValueAtTime(0.25, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.5);
        return true;
    } catch (e) {
        return false;
    }
}

function speakBroadcastMessage(title, message) {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();

    const fullText = (title ? title + ". " : "") + message;
    const utterance = new SpeechSynthesisUtterance(fullText);

    const hasBengali = /[\u0980-\u09FF]/.test(fullText);
    utterance.lang = hasBengali ? 'bn-IN' : 'en-US';
    utterance.rate = 0.95;
    utterance.pitch = 1;

    window.speechSynthesis.speak(utterance);
}

function tryPlayBroadcastAudio(title, msg) {
    const played = playBroadcastChime();
    if (played) {
        pendingAudioData = null;
        setTimeout(() => speakBroadcastMessage(title, msg), 600);
    } else {
        // ব্রাউজার আটকে দিলে ডেটা সেভ করে রাখবে, প্রথম টাচেই বাজবে
        pendingAudioData = { title: title, msg: msg };
    }
}

// পেজ খোলার পর প্রথমবার স্ক্রিনে ক্লিক বা টাচ করলেই আটকে থাকা সাউন্ড বেজে উঠবে
function unlockPendingBroadcastAudio(e) {
    if (!pendingAudioData) return;
    if (e.target.closest('button[onclick="acknowledgeBroadcast()"]')) return;

    const dataToPlay = pendingAudioData;
    pendingAudioData = null;
    playBroadcastChime();
    setTimeout(() => speakBroadcastMessage(dataToPlay.title, dataToPlay.msg), 600);
}

window.addEventListener('click', unlockPendingBroadcastAudio);
window.addEventListener('touchstart', unlockPendingBroadcastAudio, { passive: true });

window.addEventListener('load', function() {
    database.ref('site_settings/broadcast').on('value', function(snap) {
        const data = snap.val();
        const modal = document.getElementById('globalBroadcastModal');
        if (!modal) return;

        if (data && data.active === true) {
            const dismissedId = sessionStorage.getItem('dismissedBroadcastId');
            if (String(data.id) !== String(dismissedId)) {
                currentBroadcastId = data.id;
                const titleText = data.title || "জরুরি ঘোষণা";
                const msgText = data.message || "";

                document.getElementById('broadcastModalTitle').innerText = titleText;
                document.getElementById('broadcastModalMsg').innerText = msgText;
                modal.style.display = 'flex';

                tryPlayBroadcastAudio(titleText, msgText);
            }
        } else {
            modal.style.display = 'none';
            pendingAudioData = null;
            if ('speechSynthesis' in window) window.speechSynthesis.cancel();
        }
    });
});

function acknowledgeBroadcast() {
    if (currentBroadcastId) {
        sessionStorage.setItem('dismissedBroadcastId', currentBroadcastId);
    }
    pendingAudioData = null;
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    const modal = document.getElementById('globalBroadcastModal');
    if (modal) modal.style.display = 'none';
}