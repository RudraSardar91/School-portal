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

// Initialize Firebase Cloud Engine
firebase.initializeApp(firebaseConfig);
const database = firebase.database();
const auth = firebase.auth();
// ==========================================

// Generate 1240 Dummy Student Database Records
window.addEventListener('load', function() {
    const firstNamesM = ["Ayan", "Rahul", "Sayan", "Bikash", "Kaushik", "Suman", "Debraj", "Rohit", "Manoj", "Arif", "Sourav", "Bishal", "Akshay", "Shubham", "Tanay", "Pratik", "Gourav", "Ranit", "Bikram", "Imran", "Sukanta", "Dipankar", "Mantu", "Sagar", "Amit", "Samir", "Arindam"];
    const firstNamesF = ["Shreya", "Ritika", "Aditi", "Susmita", "Nabanita", "Puja", "Anjali", "Sunita", "Reshmi", "Disha", "Riya", "Neha", "Ishita", "Bristi", "Sanjana", "Papiya", "Shreyasi", "Jolly", "Farhana", "Lipi", "Rita", "Anima", "Priya", "Tania", "Swati"];
    const lastNamesList = ["Mukherjee", "Das", "Sen", "Bose", "Karmakar", "Mishra", "Patra", "Roy", "Saha", "Halder", "Ghosh", "Chakraborty", "Mallick", "Paswan", "Biswas", "Bauri", "Pramanik", "Khatun", "Sheikh", "Sengupta", "Pal", "Mandal", "Gupta", "Sharma", "Singh", "Guha", "Mitra", "Dey", "Sarkar", "Ali", "Sardar"];
    const sectionList = ["Class XI (Science)", "Class XI (Arts)", "Class XI (Commerce)", "Class XII (Science)", "Class XII (Arts)", "Class XII (Commerce)"];

    let allStudentsHTML = '';
    for(let i=1; i<=1240; i++) {
        let isMale = Math.random() > 0.5;
        let fName = isMale ? firstNamesM[Math.floor(Math.random() * firstNamesM.length)] : firstNamesF[Math.floor(Math.random() * firstNamesF.length)];
        let lName = lastNamesList[Math.floor(Math.random() * lastNamesList.length)];
        let fullName = fName + " " + lName;
        let gender = isMale ? "Male" : "Female";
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
// Secure Vault Animation Login System
// ==========================================
function startLogin() {
    let pass = document.getElementById("adminPassword").value;
    
    if (pass === "9163966795") {
        document.getElementById('input-section').style.display = 'none';
        document.getElementById('verify-section').style.display = 'block';

        let progressValue = document.querySelector('.progress-value');
        let circularProgress = document.querySelector('.circular-progress');

        let progressStartValue = 0;
        let progressEndValue = 100;
        let speed = 20;

        let progress = setInterval(() => {
            progressStartValue++;
            progressValue.textContent = `${progressStartValue}%`;
            circularProgress.style.background = `conic-gradient(#ff00ff ${progressStartValue * 3.6}deg, rgba(255,255,255,0.05) 0deg)`;

            if (progressStartValue == progressEndValue) {
                clearInterval(progress);
                
                setTimeout(() => {
                    document.getElementById('landing').classList.remove('active');
                    document.getElementById('dashboard').classList.add('active');
                    document.getElementById('adminPassword').value = "";
                    
                    document.getElementById('input-section').style.display = 'block';
                    document.getElementById('verify-section').style.display = 'none';
                    progressValue.textContent = "0%";
                    circularProgress.style.background = `conic-gradient(#ff00ff 0deg, rgba(255,255,255,0.05) 0deg)`;

                    syncDashboardStats();
                    renderChart();
                }, 500);
            }
        }, speed);

    } else {
        alert("Invalid admin password! Please enter the correct password.");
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
// 1. Save New Student to Firebase Cloud
// ==========================================
function saveStudent() {
    let name = document.getElementById('studentName').value;
    let subject = document.getElementById('studentSubject').value;
    if (name.trim() === "") { alert("Please enter the student's name!"); return; }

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
// 2. Load Students in Real-Time
// ==========================================
function loadSavedStudents() {
    let table = document.getElementById('studentTableBody');
    if(!table) return;

    database.ref('admissions_2026').on('value', function(snapshot) {
        
        let defaultRows = `
            <tr><td>#ST-2026-01</td><td>Ayan Mukherjee</td><td>Class XI (Science)</td><td><button class="btn-delete" onclick="deleteStudent('default1')"><i class="fa-solid fa-trash"></i></button></td></tr>
            <tr><td>#ST-2026-02</td><td>Shreya Das</td><td>Class XI (Arts)</td><td><button class="btn-delete" onclick="deleteStudent('default2')"><i class="fa-solid fa-trash"></i></button></td></tr>
        `;
        table.innerHTML = defaultRows;
        
        let data = snapshot.val();
        if(data) {
            let studentsArray = Object.keys(data).map(key => ({
                id: key,
                ...data[key]
            }));
            
            studentsArray.reverse().forEach(function(student) {
                let newRow = table.insertRow(0);
                newRow.innerHTML = `<td>#ST-2026-NEW</td><td>${student.studentName}</td><td>${student.studentSubject}</td><td><button class="btn-delete" onclick="deleteStudent('${student.id}')"><i class="fa-solid fa-trash"></i></button></td>`;
            });
        }
    });
}
window.addEventListener('load', loadSavedStudents);

// ==========================================
// 3. Delete Student from Firebase Cloud
// ==========================================
function deleteStudent(id) {
    if (confirm("Are you sure you want to delete this record? (It will be removed from all devices)")) {
        if(id === 'default1' || id === 'default2') {
            alert("Default records cannot be deleted. Please try deleting a newly added student.");
            return;
        }
        database.ref('admissions_2026/' + id).remove();
    }
}


// ==========================================
// Dual-Core HUD Clock Engine (with Voice AI)
// ==========================================
let lastSpokenTime = ""; 

function startHUDClock() {
    function speakTime(text) {
        let speech = new SpeechSynthesisUtterance(text);
        speech.lang = 'en-US'; 
        speech.rate = 0.95;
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
            if (m === 0) {
                speakTime(`Rudra sir, it is exactly ${hour12} o'clock.`);
            } else {
                speakTime(`Rudra sir, it is half past ${hour12}.`);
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

// Live Dashboard Stats Sync (Total Students, Attendance, Today's Collection)
function syncDashboardStats() {
    database.ref('site_settings/dashboard_stats').on('value', function(snapshot) {
        const stats = snapshot.val() || { totalStudents: 1240, attendance: 92, todayCollection: 25400 };
        
        const studentEl = document.getElementById('main-student');
        const attEl = document.getElementById('attendance-counter');
        const collEl = document.getElementById('today-collection');

        if (studentEl) studentEl.innerText = Number(stats.totalStudents).toLocaleString('en-IN');
        if (attEl) attEl.innerText = stats.attendance + "%";
        if (collEl) collEl.innerText = Number(stats.todayCollection).toLocaleString('en-IN');
    });
}

// Live Fees Chart Rendering (Current Year & Past/Present Months Only)
let feesChartInstance = null;
const allMonthLabels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
let defaultFeesData = [15000, 22000, 18000, 25400, 21000, 28000, 19500, 23000, 27000, 20000, 24500, 30000];

function renderChart() {
    const canvas = document.getElementById('feesChart');
    if (!canvas) return;

    const now = new Date();
    const currentMonth = now.getMonth(); // 0 = Jan, 11 = Dec
    const currentYear = now.getFullYear();

    // চার্টের হেডিং-এ বর্তমান বছর অটোমেটিক বসানো
    const yearEl = document.getElementById('chartYear');
    if (yearEl) yearEl.innerText = currentYear;

    // শুধু জানুয়ারি থেকে বর্তমান মাস পর্যন্ত ডেটা ও লেবেল নেওয়া
    const activeLabels = allMonthLabels.slice(0, currentMonth + 1);
    const activeDefaultData = defaultFeesData.slice(0, currentMonth + 1);

    if (feesChartInstance) {
        feesChartInstance.destroy();
    }

    const ctx = canvas.getContext('2d');
    feesChartInstance = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: activeLabels,
            datasets: [{
                label: 'Collection (₹)',
                data: [...activeDefaultData],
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

    // ফায়ারবেস থেকে লাইভ ফিজ ডেটা সিঙ্ক করা (শুধু বর্তমান ও অতীত মাস)
    database.ref('site_settings/fees_data').on('value', function(snapshot) {
        let liveFees = snapshot.val();
        if (liveFees && feesChartInstance) {
            let updatedData = [...activeDefaultData];
            Object.keys(liveFees).forEach(monthIdx => {
                let idx = Number(monthIdx);
                if (idx <= currentMonth) {
                    updatedData[idx] = Number(liveFees[monthIdx]);
                }
            });
            feesChartInstance.data.datasets[0].data = updatedData;
            feesChartInstance.update();
        }
    });
}

// ==========================================
// Admin Control App Sync (Lock & Notice)
// ==========================================
window.addEventListener('load', function() {
    // 1. Maintenance Mode Check
    database.ref('site_settings/maintenance').on('value', function(snapshot) {
        let overlay = document.getElementById('maintenanceOverlay');
        if (overlay) {
            overlay.style.display = (snapshot.val() === true) ? 'flex' : 'none';
        }
    });

    // 2. Live Notice Board Check
    database.ref('site_settings/notice').on('value', function(snapshot) {
        let notice = snapshot.val();
        let bar = document.getElementById('liveNoticeBar');
        let textEl = document.getElementById('liveNoticeText');
        if (bar && textEl) {
            if (notice && notice.trim() !== "") {
                textEl.innerText = "📢 Urgent Notice: " + notice;
                bar.style.display = 'block';
            } else {
                bar.style.display = 'none';
            }
        }
    });
});


// ==========================================
// Real Firebase User Login & Registration
// ==========================================
function openUserAuth(type) {
    document.getElementById('userAuthModal').style.display = 'flex';
    switchAuthView(type);
}

function closeUserAuth() {
    document.getElementById('userAuthModal').style.display = 'none';
    ['lEmail', 'lPass', 'rName', 'rEmail', 'rPass'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = "";
    });
}

function switchAuthView(type) {
    document.getElementById('successAnimation').style.display = 'none';
    if (type === 'login') {
        document.getElementById('userLoginForm').style.display = 'block';
        document.getElementById('userRegisterForm').style.display = 'none';
    } else {
        document.getElementById('userLoginForm').style.display = 'none';
        document.getElementById('userRegisterForm').style.display = 'block';
    }
}

// 1. User Registration
function processUserRegister() {
    const name = document.getElementById('rName').value.trim();
    const email = document.getElementById('rEmail').value.trim();
    const pass = document.getElementById('rPass').value.trim();

    if (!name || !email || !pass) {
        alert("Please fill in your name, email, and password!");
        return;
    }
    if (pass.length < 6) {
        alert("Password must be at least 6 characters!");
        return;
    }

    auth.createUserWithEmailAndPassword(email, pass)
        .then(userCred => {
            return userCred.user.updateProfile({ displayName: name });
        })
        .then(() => {
            logSecurityEvent("NEW_REGISTER", `New user registered: ${name} (${email})`);
            document.getElementById('userRegisterForm').style.display = 'none';
            document.getElementById('successAnimation').style.display = 'block';
            document.getElementById('successText').innerText = `Welcome, ${name}!`;

            setTimeout(() => {
                closeUserAuth();
            }, 2000);
        })
        .catch(err => {
            alert("❌ Registration Failed: " + err.message);
        });
}

// 2. User Login
function processUserLogin() {
    const email = document.getElementById('lEmail').value.trim();
    const pass = document.getElementById('lPass').value.trim();

    if (!email || !pass) {
        alert("Please enter both email and password!");
        return;
    }

    auth.signInWithEmailAndPassword(email, pass)
        .then(userCred => {
            const userName = userCred.user.displayName || email.split('@')[0];
            logSecurityEvent("USER_LOGIN", `${userName} logged into the portal.`);

            document.getElementById('userLoginForm').style.display = 'none';
            document.getElementById('successAnimation').style.display = 'block';
            document.getElementById('successText').innerText = `Welcome back, ${userName}!`;

            setTimeout(() => {
                closeUserAuth();
            }, 2000);
        })
        .catch(() => {
            alert("❌ Invalid email or password!");
        });
}

// 3. User Logout
function logoutUser() {
    auth.signOut().then(() => {
        alert("Logged out successfully.");
    });
}

// 4. Auto-Update Topbar & Auto-Fill Support Ticket Name
auth.onAuthStateChanged(user => {
    const authArea = document.getElementById('authButtonsArea');
    const ticketNameInput = document.getElementById('ticketName');

    if (user) {
        const displayName = user.displayName || user.email.split('@')[0];
        if (authArea) {
            authArea.innerHTML = `
                <span style="color: #00ffff; font-weight: bold; font-size: 14px;">Hi, ${displayName}</span>
                <button class="btn-auth-outline" style="border-color: #ef4444; color: #ef4444;" onclick="logoutUser()">Logout</button>
            `;
        }
        if (ticketNameInput) ticketNameInput.value = displayName;
    } else {
        if (authArea) {
            authArea.innerHTML = `
                <button class="btn-auth-outline" onclick="openUserAuth('login')">Login</button>
                <button class="btn-auth-fill" onclick="openUserAuth('register')">Register</button>
            `;
        }
        if (ticketNameInput) ticketNameInput.value = "";
    }
});

// ==========================================
// Feature 3: Real-time Presence & Security Audit Log
// ==========================================

// 1. Live Online User Tracker (Firebase onDisconnect)
const connectedRef = database.ref('.info/connected');
const onlineUsersRef = database.ref('site_analytics/online_users');

connectedRef.on('value', function(snap) {
    if (snap.val() === true) {
        const myCon = onlineUsersRef.push();
        myCon.onDisconnect().remove();
        myCon.set({
            joinedAt: firebase.database.ServerValue.TIMESTAMP
        });
    }
});

// 2. Save Security Audit Log
function logSecurityEvent(actionType, details) {
    const now = new Date().toLocaleString('en-IN', { 
        hour: '2-digit', minute: '2-digit', second: '2-digit', day: '2-digit', month: 'short' 
    });
    database.ref('site_analytics/audit_logs').push({
        action: actionType,
        details: details,
        time: now
    });
}

// ==========================================
// Feature 4: Student Support Ticketing System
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
    if (!name || !msg) { alert("Please enter both your name and issue!"); return; }

    let ticketId = "TKT-" + Math.floor(1000 + Math.random() * 9000);
    database.ref('site_support/tickets').push({
        ticketId: ticketId,
        name: name,
        message: msg,
        status: "Pending",
        reply: "",
        time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
    });

    logSecurityEvent("NEW_TICKET", `${name} submitted a support ticket (${ticketId}).`);
    document.getElementById('ticketMsg').value = "";
    alert("✅ Your ticket (" + ticketId + ") has been sent to the admin!");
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
                        ${t.reply ? `<div style="background: rgba(34,197,94,0.1); border-left: 3px solid #22c55e; padding: 6px 8px; color: #86efac; font-size: 12px;"><b>Admin Reply:</b> ${t.reply}</div>` : ''}
                    </div>`;
            });
        } else {
            box.innerHTML = `<p style="color: #64748b;">No tickets found.</p>`;
        }
    });
}

// ==========================================
// Draggable Support Button (with Auto-Save Position)
// ==========================================
window.addEventListener('load', function(){
    const btn = document.getElementById('floatingSupportBtn');
    if (!btn) return;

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
            localStorage.setItem('supportBtnPos', JSON.stringify({
                left: btn.style.left,
                top: btn.style.top
            }));
        } else {
            openSupportModal();
        }
    }

    // PC (Mouse) Events
    btn.addEventListener('mousedown', startDrag);
    window.addEventListener('mousemove', onDrag);
    window.addEventListener('mouseup', endDrag);

    // Mobile (Touch) Events
    btn.addEventListener('touchstart', startDrag, { passive: true });
    window.addEventListener('touchmove', onDrag, { passive: true });
    window.addEventListener('touchend', endDrag);
});

// ==========================================
// Feature 5: Global Broadcast Alert + Auto-Unlock AI Voice
// ==========================================
let currentBroadcastId = null;
let pendingAudioData = null;

function playBroadcastChime() {
    try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        const ctx = new AudioCtx();
        if (ctx.state === 'suspended') {
            return false;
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
        pendingAudioData = { title: title, msg: msg };
    }
}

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
                const titleText = data.title || "Urgent Announcement";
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


// ==========================================
// Feature 6: Live Activities & Media Gallery (Full Ratio + Lightbox)
// ==========================================
function getYouTubeEmbedUrl(url) {
    let regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    let match = url.match(regExp);
    return (match && match[2].length === 11) ? `https://www.youtube.com/embed/${match[2]}` : url;
}

function openImageLightbox(url, title) {
    let lightbox = document.getElementById('galleryImageLightbox');
    if (!lightbox) {
        lightbox = document.createElement('div');
        lightbox.id = 'galleryImageLightbox';
        lightbox.style.cssText = 'position:fixed; inset:0; background:rgba(5,7,10,0.92); backdrop-filter:blur(8px); z-index:9999999; display:flex; flex-direction:column; justify-content:center; align-items:center; padding:20px;';
        lightbox.onclick = function(e) {
            if (e.target === lightbox) lightbox.style.display = 'none';
        };
        lightbox.innerHTML = `
            <button onclick="document.getElementById('galleryImageLightbox').style.display='none'" style="position:absolute; top:20px; right:25px; background:rgba(239,68,68,0.2); border:1px solid #ef4444; color:#fff; font-size:22px; width:40px; height:40px; border-radius:50%; cursor:pointer;">×</button>
            <img id="lightboxImg" src="" style="max-width:95%; max-height:80vh; object-fit:contain; border-radius:10px; box-shadow:0 0 30px rgba(0,255,255,0.25);">
            <p id="lightboxCaption" style="color:#e2e8f0; margin-top:14px; font-size:16px; font-weight:bold; text-align:center;"></p>
        `;
        document.body.appendChild(lightbox);
    }
    document.getElementById('lightboxImg').src = url;
    document.getElementById('lightboxCaption').innerText = title;
    lightbox.style.display = 'flex';
}

window.addEventListener('load', function() {
    database.ref('site_settings/gallery').on('value', function(snapshot) {
        const grid = document.getElementById('liveGalleryGrid');
        if (!grid) return;

        const data = snapshot.val();
        grid.innerHTML = "";

        if (!data) {
            grid.innerHTML = `<p style="color: var(--table-text); grid-column: 1 / -1; text-align: center; padding: 30px;">No photos or videos uploaded yet.</p>`;
            return;
        }

        Object.keys(data).reverse().forEach(key => {
            const item = data[key];
            const safeTitle = (item.title || "").replace(/'/g, "\\'");
            let mediaHTML = "";

            if (item.type === "photo") {
                mediaHTML = `
                    <div style="background: #090a0f; height: 240px; display: flex; justify-content: center; align-items: center; overflow: hidden; cursor: zoom-in;" onclick="openImageLightbox('${item.url}', '${safeTitle}')">
                        <img src="${item.url}" alt="${item.title}" style="max-width: 100%; max-height: 100%; object-fit: contain; display: block; transition: transform 0.25s;">
                    </div>`;
            } else if (item.type === "youtube") {
                const embedUrl = getYouTubeEmbedUrl(item.url);
                mediaHTML = `<iframe width="100%" height="240" src="${embedUrl}" frameborder="0" allowfullscreen style="display: block; background: #090a0f;"></iframe>`;
            } else {
                mediaHTML = `
                    <video width="100%" height="240" controls playsinline style="background: #090a0f; object-fit: contain; display: block;">
                        <source src="${item.url}" type="video/mp4">
                    </video>`;
            }

            grid.innerHTML += `
                <div style="background: var(--card-bg); border: 1px solid var(--border-color); border-radius: 12px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.2);">
                    ${mediaHTML}
                    <div style="padding: 12px 15px; display: flex; justify-content: space-between; align-items: center;">
                        <h4 style="color: var(--heading-color); font-size: 15px; margin: 0;">${item.title}</h4>
                        ${item.type === "photo" ? `<small style="color: #3b82f6; font-size: 11px; cursor: pointer;" onclick="openImageLightbox('${item.url}', '${safeTitle}')"><i class="fa-solid fa-expand"></i> Full View</small>` : ''}
                    </div>
                </div>`;
        });
    });
});

// ==========================================
// Feature 7: Realistic Online Fee Payment & Digital Receipt
// ==========================================
let currentFeeStudent = null;
let selectedPayMethod = "upi";

function fetchStudentForFee() {
    const query = document.getElementById('feeRollInput').value.trim().toLowerCase();
    const errEl = document.getElementById('feeLookupError');
    const card = document.getElementById('feeDetailsCard');

    if (!query) {
        errEl.innerText = "Please enter a Roll Number (e.g., 0001).";
        errEl.style.display = "block";
        card.style.display = "none";
        return;
    }

    const rows = document.querySelectorAll('#fullStudentDatabase tr');
    let found = null;

    for (let row of rows) {
        const cols = row.getElementsByTagName('td');
        if (cols.length >= 6) {
            const roll = cols[0].textContent.trim();
            if (roll.toLowerCase() === query || roll.toLowerCase().endsWith(query)) {
                found = {
                    roll: roll,
                    name: cols[1].textContent.trim(),
                    className: cols[4].textContent.trim(),
                    phone: cols[5].textContent.trim()
                };
                break;
            }
        }
    }

    if (!found) {
        errEl.innerText = "❌ No student found with this Roll Number. Try 0001 to 1240.";
        errEl.style.display = "block";
        card.style.display = "none";
        return;
    }

    errEl.style.display = "none";
    currentFeeStudent = found;

    document.getElementById('feeStName').innerText = found.name;
    document.getElementById('feeStRoll').innerText = found.roll;
    document.getElementById('feeStClass').innerText = found.className;
    document.getElementById('feeStPhone').innerText = found.phone;

    card.style.display = "block";
    calculateTotalFee();
}

function calculateTotalFee() {
    let total = 0;
    document.querySelectorAll('.fee-item-cb:checked').forEach(cb => {
        total += Number(cb.value);
    });
    const display = document.getElementById('feeTotalDisplay');
    if (display) display.innerText = total.toLocaleString('en-IN');
    return total;
}

function openPaymentGateway() {
    const total = calculateTotalFee();
    if (!currentFeeStudent) {
        alert("Please fetch a student record first!");
        return;
    }
    if (total <= 0) {
        alert("Please select at least one fee head to pay!");
        return;
    }

    document.getElementById('gwAmountDisplay').innerText = total.toLocaleString('en-IN');
    document.getElementById('gwFormBody').style.display = "block";
    document.getElementById('gwProcessingBody').style.display = "none";

    // Generate Demo UPI QR Code
    const upiData = encodeURIComponent(`upi://pay?pa=kmhs.fees@okicici&pn=Kotalpur%20School&am=${total}&cu=INR`);
    document.getElementById('gwUpiQr').src = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${upiData}`;

    switchPayMethod('upi');
    document.getElementById('paymentGatewayModal').style.display = "flex";
}

function closePaymentGateway() {
    document.getElementById('paymentGatewayModal').style.display = "none";
}

function switchPayMethod(method) {
    selectedPayMethod = method;
    document.getElementById('payTabUpi').style.display = (method === 'upi') ? 'block' : 'none';
    document.getElementById('payTabCard').style.display = (method === 'card') ? 'block' : 'none';
    document.getElementById('payTabNetbanking').style.display = (method === 'netbanking') ? 'block' : 'none';

    const tabs = { upi: 'tabBtnUpi', card: 'tabBtnCard', netbanking: 'tabBtnBank' };
    Object.keys(tabs).forEach(k => {
        const btn = document.getElementById(tabs[k]);
        if (k === method) {
            btn.style.background = '#3b82f6';
            btn.style.borderColor = '#3b82f6';
            btn.style.color = '#fff';
        } else {
            btn.style.background = '#1e293b';
            btn.style.borderColor = '#334155';
            btn.style.color = '#cbd5e1';
        }
    });
}

function processDemoPayment() {
    let methodLabel = "UPI (QR / App)";
    if (selectedPayMethod === 'upi') {
        const upiId = document.getElementById('gwUpiId').value.trim();
        if (upiId) methodLabel = `UPI (${upiId})`;
    } else if (selectedPayMethod === 'card') {
        const num = document.getElementById('gwCardNum').value.trim();
        const exp = document.getElementById('gwCardExp').value.trim();
        const cvv = document.getElementById('gwCardCvv').value.trim();
        if (!num || !exp || !cvv) {
            alert("Please enter demo card details!");
            return;
        }
        methodLabel = `Card (•••• ${num.slice(-4)})`;
    } else if (selectedPayMethod === 'netbanking') {
        methodLabel = `Net Banking (${document.getElementById('gwBankName').value})`;
    }

    // Collect selected fee items
    const items = [];
    let total = 0;
    document.querySelectorAll('.fee-item-cb:checked').forEach(cb => {
        const amt = Number(cb.value);
        items.push({ name: cb.getAttribute('data-name'), amount: amt });
        total += amt;
    });

    // Show Realistic Bank Processing Animation
    document.getElementById('gwFormBody').style.display = "none";
    document.getElementById('gwProcessingBody').style.display = "block";
    document.getElementById('gwStatusTitle').innerText = "Connecting to Bank Server...";
    document.getElementById('gwStatusSub').innerText = "Securing 256-bit encrypted session...";

    setTimeout(() => {
        document.getElementById('gwStatusTitle').innerText = "Verifying Payment...";
        document.getElementById('gwStatusSub').innerText = "Generating Official Digital Receipt...";
    }, 1200);

    setTimeout(() => {
        const now = new Date();
        const txn = {
            receiptNo: "KMHS-" + Math.floor(100000 + Math.random() * 900000),
            txnId: "TXN" + Date.now().toString().slice(-8),
            date: now.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
            studentName: currentFeeStudent.name,
            roll: currentFeeStudent.roll,
            className: currentFeeStudent.className,
            method: methodLabel,
            items: items,
            total: total
        };

        // Save to LocalStorage History
        const history = JSON.parse(localStorage.getItem('rudra_fee_transactions') || "[]");
        history.unshift(txn);
        localStorage.setItem('rudra_fee_transactions', JSON.stringify(history.slice(0, 20)));

        // Log to Security Audit Logs
        if (typeof logSecurityEvent === 'function') {
            logSecurityEvent("FEE_PAYMENT", `${txn.studentName} (${txn.roll}) paid ₹${txn.total} via ${txn.method}.`);
        }

        closePaymentGateway();
        renderFeeHistory();
        showOfficialReceipt(txn);
    }, 2600);
}

function renderFeeHistory() {
    const tbody = document.getElementById('feeHistoryBody');
    if (!tbody) return;
    const history = JSON.parse(localStorage.getItem('rudra_fee_transactions') || "[]");

    if (history.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" style="text-align: center; color: #94a3b8;">No transactions yet.</td></tr>`;
        return;
    }

    tbody.innerHTML = "";
    history.forEach((t, idx) => {
        tbody.innerHTML += `
            <tr>
                <td><b>${t.receiptNo}</b></td>
                <td>${t.studentName}<br><small style="color:#94a3b8;">${t.roll}</small></td>
                <td>${t.method}</td>
                <td style="color: #22c55e; font-weight: bold;">₹ ${t.total.toLocaleString('en-IN')}</td>
                <td>${t.date}</td>
                <td><button onclick="openReceiptByIndex(${idx})" style="background:#3b82f6; color:#fff; border:none; padding:5px 10px; border-radius:6px; cursor:pointer; font-size:12px;"><i class="fa-solid fa-receipt"></i> View</button></td>
            </tr>`;
    });
}

function openReceiptByIndex(idx) {
    const history = JSON.parse(localStorage.getItem('rudra_fee_transactions') || "[]");
    if (history[idx]) showOfficialReceipt(history[idx]);
}

function showOfficialReceipt(txn) {
    document.getElementById('rcptNo').innerText = txn.receiptNo;
    document.getElementById('rcptTxn').innerText = txn.txnId;
    document.getElementById('rcptDate').innerText = txn.date;
    document.getElementById('rcptName').innerText = txn.studentName;
    document.getElementById('rcptRoll').innerText = txn.roll;
    document.getElementById('rcptClass').innerText = txn.className;
    document.getElementById('rcptMethod').innerText = txn.method;
    document.getElementById('rcptTotal').innerText = txn.total.toLocaleString('en-IN');

    const tbody = document.getElementById('rcptItemsBody');
    tbody.innerHTML = "";
    txn.items.forEach(item => {
        tbody.innerHTML += `
            <tr>
                <td style="padding: 8px; border-bottom: 1px solid #e2e8f0;">${item.name}</td>
                <td style="padding: 8px; text-align: right; border-bottom: 1px solid #e2e8f0;">₹ ${item.amount.toLocaleString('en-IN')}</td>
            </tr>`;
    });

    document.getElementById('receiptModal').style.display = "flex";
}

function printOfficialReceipt() {
    const content = document.getElementById('printableReceiptArea').innerHTML;
    const win = window.open('', '', 'width=700,height=750');
    win.document.write(`
        <html>
        <head>
            <title>Official Fee Receipt - Kotalpur Madhusudan High School</title>
            <style>body { font-family: Arial, sans-serif; padding: 30px; color: #0f172a; }</style>
        </head>
        <body>${content}</body>
        </html>
    `);
    win.document.close();
    win.focus();
    win.print();
}

window.addEventListener('load', renderFeeHistory);

// ==========================================
// Feature 8: Smart Digital Student ID Card Generator (QR Verified)
// ==========================================
function generateStudentIdCard() {
    const query = document.getElementById('idRollInput').value.trim().toLowerCase();
    const bloodGroup = document.getElementById('idBloodGroup').value;
    const photoInput = document.getElementById('idPhotoInput');
    const errEl = document.getElementById('idLookupError');
    const previewWrapper = document.getElementById('idCardPreviewWrapper');
    const printBtn = document.getElementById('printIdBtn');

    if (!query) {
        errEl.innerText = "Please enter a Roll Number (e.g., 0001).";
        errEl.style.display = "block";
        previewWrapper.style.display = "none";
        printBtn.style.display = "none";
        return;
    }

    const rows = document.querySelectorAll('#fullStudentDatabase tr');
    let found = null;

    for (let row of rows) {
        const cols = row.getElementsByTagName('td');
        if (cols.length >= 6) {
            const roll = cols[0].textContent.trim();
            if (roll.toLowerCase() === query || roll.toLowerCase().endsWith(query)) {
                found = {
                    roll: roll,
                    name: cols[1].textContent.trim(),
                    gender: cols[2].textContent.trim(),
                    age: cols[3].textContent.trim(),
                    className: cols[4].textContent.trim(),
                    phone: cols[5].textContent.trim()
                };
                break;
            }
        }
    }

    if (!found) {
        errEl.innerText = "❌ No student found with this Roll Number. Try 0001 to 1240.";
        errEl.style.display = "block";
        previewWrapper.style.display = "none";
        printBtn.style.display = "none";
        return;
    }

    errEl.style.display = "none";

    // Populate ID Card Details
    document.getElementById('cardName').innerText = found.name;
    document.getElementById('cardRoll').innerText = found.roll;
    document.getElementById('cardClass').innerText = found.className;
    document.getElementById('cardGenderAge').innerText = `${found.gender} / ${found.age} Yrs`;
    document.getElementById('cardBlood').innerText = bloodGroup;
    document.getElementById('cardPhone').innerText = found.phone;

    // Generate Scannable Verification QR Code
    const qrText = encodeURIComponent(`Kotalpur Madhusudan High School\nName: ${found.name}\nRoll: ${found.roll}\nClass: ${found.className}\nBlood: ${bloodGroup}\nContact: ${found.phone}\nStatus: VERIFIED STUDENT`);
    document.getElementById('cardQrImg').src = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${qrText}`;

    // Load Uploaded Photo or Default Avatar
    const cardPhotoEl = document.getElementById('cardPhoto');
    if (photoInput && photoInput.files && photoInput.files[0]) {
        const reader = new FileReader();
        reader.onload = function(e) {
            cardPhotoEl.src = e.target.result;
        };
        reader.readAsDataURL(photoInput.files[0]);
    } else {
        cardPhotoEl.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(found.name)}&background=2563eb&color=fff&size=150&bold=true`;
    }

    previewWrapper.style.display = "flex";
    printBtn.style.display = "inline-block";

    // Log to Security Audit Logs
    if (typeof logSecurityEvent === 'function') {
        logSecurityEvent("ID_CARD_GENERATED", `Generated Digital ID Card for ${found.name} (${found.roll}).`);
    }
}

function printStudentIdCard() {
    const cardHTML = document.getElementById('printableIdCard').outerHTML;
    const win = window.open('', '', 'width=500,height=650');
    win.document.write(`
        <html>
        <head>
            <title>Student ID Card - Kotalpur Madhusudan High School</title>
            <style>
                body {
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    min-height: 100vh;
                    margin: 0;
                    background: #f1f5f9;
                    -webkit-print-color-adjust: exact !important;
                    print-color-adjust: exact !important;
                }
            </style>
        </head>
        <body>${cardHTML}</body>
        </html>
    `);
    win.document.close();
    win.focus();
    setTimeout(() => win.print(), 400);
}