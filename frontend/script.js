// Game State
let state = {
    round: 1,
    gold: 1000,
    money: 1000,
    output: 1000,
    price: 100,
    trust: 100,
    living: 100,
    history: []
};

// Save initial state for comparison
const initialState = { ...state };
const historyLog = [];
let chartInstance = null;

// DOM Elements
const screens = {
    title: document.getElementById('title-screen'),
    game: document.getElementById('game-screen'),
    report: document.getElementById('report-screen')
};

// Particles.js Config
particlesJS("particles-js", {
    particles: {
        number: { value: 50, density: { enable: true, value_area: 800 } },
        color: { value: "#D4AF37" },
        shape: { type: "circle" },
        opacity: { value: 0.5, random: true },
        size: { value: 3, random: true },
        line_linked: { enable: false },
        move: { enable: true, speed: 1, direction: "top", out_mode: "out" }
    }
});

// Navigation
document.getElementById('start-btn').onclick = () => {
    document.getElementById('title-screen').classList.remove('active');
    document.getElementById('title-screen').classList.add('hidden');
    document.getElementById('intro-screen').classList.remove('hidden');
    document.getElementById('intro-screen').classList.add('active');
};

document.getElementById('continue-intro-btn').onclick = () => {
    document.getElementById('intro-screen').classList.remove('active');
    document.getElementById('intro-screen').classList.add('hidden');
    document.getElementById('game-screen').classList.remove('hidden');
    document.getElementById('game-screen').classList.add('active');
    startGame();
};

document.getElementById('replay-btn').onclick = () => {
    resetGame();
};

document.getElementById('send-btn').addEventListener('click', sendMessage);
document.getElementById('chat-input').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendMessage();
});

// Chat Widget Toggle
const chatWidgetContainer = document.getElementById('chat-widget-container');
document.getElementById('chat-widget-btn').addEventListener('click', () => {
    chatWidgetContainer.classList.toggle('hidden');
});
document.getElementById('close-chat-btn').addEventListener('click', () => {
    chatWidgetContainer.classList.add('hidden');
});

function showScreen(screenName) {
    Object.values(screens).forEach(s => s.classList.remove('active', 'hidden'));
    Object.values(screens).forEach(s => s.classList.add('hidden'));
    screens[screenName].classList.add('active');
    screens[screenName].classList.remove('hidden');
}

function startGame() {
    loadRound();
}

function resetGame() {
    state = { ...initialState };
    state.history = [];
    historyLog.length = 0;
    updateDashboard();
    showScreen('game');
    loadRound();
}

function updateDashboard() {
    const format = (val, isPercent = false) => Math.round(val) + (isPercent ? '%' : '');
    
    updateIndicator('ind-gold', 'val-gold', format(state.gold));
    updateIndicator('ind-money', 'val-money', format(state.money));
    updateIndicator('ind-output', 'val-output', format(state.output));
    updateIndicator('ind-price', 'val-price', format(state.price));
    updateIndicator('ind-trust', 'val-trust', format(state.trust, true));
    updateIndicator('ind-living', 'val-living', format(state.living));
}

function updateIndicator(indId, valId, newValue) {
    const el = document.getElementById(valId);
    const container = document.getElementById(indId);
    if (el.innerText !== newValue) {
        el.innerText = newValue;
        container.classList.remove('changed');
        void container.offsetWidth; // trigger reflow
        container.classList.add('changed');
    }
}

const roundsData = [
    {
        title: "Vòng 1: Cái chạm vàng",
        scenario: '"Tâu bệ hạ, di sản phép thuật của người vẫn còn đâu đó trong truyền thuyết. Dân gian đồn rằng chỉ cần một giọt tinh chất vàng xưa, ngân khố sẽ đầy trở lại chỉ sau một đêm." — Quan Ngân khố thì thầm.',
        choices: [
            { text: "Biến đồ trang trí trong cung điện thành vàng.", effect: { gold: +500 } },
            { text: "Biến công cụ và máy móc sản xuất thành vàng.", effect: { gold: +1000, output: -300, trust: -10 } },
            { text: "Chỉ tạo một lượng vàng giới hạn.", effect: { gold: +200, trust: +10 } },
            { text: "Không dùng năng lực cũ; dồn toàn lực vào sản xuất thật.", effect: { output: +200, trust: +20 } }
        ]
    },
    {
        title: "Vòng 2: Đúc thêm tiền",
        scenario: "Tin tức về kho vàng mới lan khắp kinh thành. Dân chúng tụ tập trước cổng hoàng cung, reo hò tên ngài — thứ âm thanh mà, nếu nhắm mắt lại, Midas vẫn còn nhớ, từng vang lên đúng như vậy vào cái ngày mọi thứ ngài chạm vào bắt đầu lấp lánh.",
        choices: [
            { text: "Đúc và phân phát một lượng tiền khổng lồ ngay lập tức.", effect: { money: +1000, price: +80, trust: +10 } },
            { text: "Đúc tiền tương ứng chặt chẽ với mức tăng trưởng sản lượng thực tế.", effect: { money: +200, price: +10 } },
            { text: "Không đúc thêm tiền, giữ nguyên hiện trạng.", effect: { trust: -10 } },
            { text: "Dùng vàng đầu tư vào nông nghiệp và công nghệ thay vì đúc tiền.", effect: { gold: -300, output: +400, trust: +20 } }
        ]
    },
    {
        title: "Vòng 3: Giá cả tăng",
        scenario: "Giá một ổ bánh mì đã tăng gấp ba trong một tuần. Ngoài chợ, người ta không còn tin vào những đồng xu mới đúc — họ đổi chác trực tiếp, tích trữ lương thực, và một số bắt đầu kéo nhau ra bờ sông Pactolus, không phải để cầu nguyện như ngài từng làm, mà để thì thầm rằng có lẽ dòng sông vẫn còn giữ chút phép màu năm xưa.",
        choices: [
            { text: "Phát tiền cứu trợ khẩn cấp trực tiếp cho các hộ dân.", effect: { money: +500, price: +100, trust: +20, living: -20 } },
            { text: "Giảm tốc độ đúc tiền mới.", effect: { price: -20, trust: -20, living: +10 } },
            { text: "Dồn vốn đầu tư mở rộng sản lượng hàng hóa và lương thực.", effect: { gold: -200, output: +300, price: -30, living: +30 } },
            { text: "Áp giá trần bắt buộc lên các mặt hàng thiết yếu.", effect: { output: -200, trust: -30, price: -50 } }
        ]
    },
    {
        title: "Vòng 4: Mất mùa",
        scenario: "Một trận hạn hán chưa từng có quét qua các cánh đồng phía Nam. Không có phép thuật nào, không có đồng vàng nào có thể khiến mưa rơi xuống. Lần đầu tiên trong triều đại của mình, Midas đối mặt với một cuộc khủng hoảng không đến từ lòng tham — mà từ chính thiên nhiên.",
        choices: [
            { text: "Dùng vàng trong ngân khố để nhập khẩu lương thực từ các vương quốc lân bang.", effect: { gold: -500, output: +200, living: +20, trust: +10 } },
            { text: "In thêm tiền cứu trợ khẩn cấp phát cho dân chúng.", effect: { money: +500, price: +150, living: -40, trust: -30 } },
            { text: "Đầu tư mạnh vào thủy lợi và phục hồi sản xuất nông nghiệp.", effect: { gold: -300, output: +100, living: +10 } },
            { text: "Khóa chặt kho vàng, giữ nguyên số dư ngân khố ở mức cao.", effect: { living: -50, trust: -40, output: -300 } }
        ]
    }
];

function loadRound() {
    const roundIdx = state.round - 1;
    if (roundIdx >= roundsData.length) {
        finishGame();
        return;
    }
    
    const rData = roundsData[roundIdx];
    document.getElementById('round-title').innerText = rData.title;
    document.getElementById('round-scenario').innerText = rData.scenario;
    
    const container = document.getElementById('choices-container');
    container.innerHTML = '';
    
    rData.choices.forEach((choice, index) => {
        const btn = document.createElement('button');
        btn.className = 'choice-btn';
        btn.innerText = choice.text;
        btn.onclick = () => makeChoice(choice);
        container.appendChild(btn);
    });
}

function makeChoice(choice) {
    historyLog.push({
        round: state.round,
        choice: choice.text
    });
    
    // Apply explicit effects
    for (const [key, val] of Object.entries(choice.effect)) {
        state[key] += val;
    }
    
    // Macroeconomic simulation step (P = MV/Q roughly)
    // If money grows faster than output, prices rise.
    const moneyGrowth = state.money / initialState.money;
    const outputGrowth = state.output / initialState.output;
    
    // Adjust price based on MV = PQ (assuming V is constant) -> P = M/Q
    // We blend explicit price changes with fundamental equation
    const fundamentalPrice = 100 * (moneyGrowth / Math.max(outputGrowth, 0.1));
    state.price = (state.price + fundamentalPrice) / 2;
    
    // Adjust living standards: Living ~ Output / Price
    const realPurchasingPower = state.output / state.price;
    state.living = realPurchasingPower * 100;
    
    // Bound indicators
    state.trust = Math.max(0, Math.min(100, state.trust));
    state.living = Math.max(0, state.living);
    state.output = Math.max(0, state.output);
    state.price = Math.max(1, state.price);
    
    // Record history for chart
    state.history.push({ ...state });
    
    updateDashboard();
    state.round++;
    
    // Notify RAG backend of turn update asynchronously
    notifyTurnUpdate();
    
    loadRound();
}

async function notifyTurnUpdate() {
    try {
        await fetch('https://midas-game-1.onrender.com/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                userPrompt: "TURN_UPDATE",
                currentState: state,
                isTurnUpdate: true
            })
        });
    } catch (e) {
        console.error("Failed to notify backend", e);
    }
}

function finishGame() {
    showScreen('report');
    
    // Calculate Score
    const finalScore = Math.round((state.trust + state.living + (state.output/10)) / 3);
    document.getElementById('prosperity-score').innerText = finalScore;
    
    // Title
    let title = "Vị Vua Vẫn Còn Lời Nguyền";
    if (state.living > 150) title = "Người Gieo Mầm Trên Đất Cằn";
    else if (state.trust < 50) title = "Midas Của Ảo Ảnh";
    if (state.living > 120 && state.trust > 80 && state.output > 1200) title = "Người Đã Tắm Sông Pactolus Lần Hai";
    
    document.getElementById('kingdom-title').innerText = title;
    
    // Populate Table
    const table = document.getElementById('metrics-table');
    table.innerHTML = '<tr><th>Chỉ số</th><th>Bắt đầu</th><th>Kết thúc</th></tr>';
    
    const metricsMap = {
        gold: 'Vàng', money: 'Tiền', output: 'Sản Lượng', 
        price: 'Mức Giá', trust: 'Niềm Tin', living: 'Đời Sống'
    };
    
    for (const [key, label] of Object.entries(metricsMap)) {
        const startVal = Math.round(initialState[key]);
        const endVal = Math.round(state[key]);
        const diff = endVal - startVal;
        const colorClass = diff >= 0 ? (key === 'price' ? 'negative' : 'positive') : (key === 'price' ? 'positive' : 'negative');
        
        table.innerHTML += `
            <tr>
                <td>${label}</td>
                <td>${startVal}</td>
                <td class="${colorClass}">${endVal}</td>
            </tr>
        `;
    }
    
    // Synopsis
    document.getElementById('synopsis-text').innerText = `${title}, vương quốc của ngài kết thúc nhiệm kỳ với điểm thịnh vượng ${finalScore}. Giống như lần đầu tiên bàn tay ngài học được cái giá của ánh vàng, lần này những quyết định của ngài (như ${historyLog[0]?.choice || ''}) đã để lại hậu quả rõ rệt. Dòng sông Pactolus vẫn chảy — câu hỏi là, ngài có còn cần đến nó nữa không.`;
    
    // Audit Log
    const auditList = document.getElementById('audit-log-list');
    auditList.innerHTML = '';
    historyLog.forEach(log => {
        const li = document.createElement('li');
        li.innerText = `Round ${log.round}: ${log.choice}`;
        auditList.appendChild(li);
    });
    
    drawChart();
    populateSuggestedQuestions();
}

function drawChart() {
    const ctx = document.getElementById('macro-chart').getContext('2d');
    if (chartInstance) chartInstance.destroy();
    
    const labels = ['Bắt đầu', 'Vòng 1', 'Vòng 2', 'Vòng 3', 'Vòng 4'];
    const moneyData = [initialState.money, ...state.history.map(h => h.money)];
    const outputData = [initialState.output, ...state.history.map(h => h.output)];
    const priceData = [initialState.price, ...state.history.map(h => h.price)];
    
    chartInstance = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [
                { label: 'Tiền', data: moneyData, borderColor: '#4CAF50', tension: 0.3 },
                { label: 'Sản Lượng', data: outputData, borderColor: '#2196F3', tension: 0.3 },
                { label: 'Mức Giá', data: priceData, borderColor: '#f44336', tension: 0.3 }
            ]
        },
        options: {
            responsive: true,
            scales: {
                y: { beginAtZero: true, grid: { color: 'rgba(255,255,255,0.1)' } },
                x: { grid: { color: 'rgba(255,255,255,0.1)' } }
            },
            plugins: {
                legend: { labels: { color: '#fff' } }
            }
        }
    });
}

const presetQuestions = [
    "Vì sao tôi có nhiều vàng mà đời sống vẫn giảm?",
    "Tại sao phát thêm tiền làm giá tăng?",
    "Tôi đã sai ở quyết định nào?",
    "Có phải tăng lượng tiền luôn luôn xấu?",
    "Vàng khác với của cải thực như thế nào?",
    "Tôi nên thay đổi quyết định nào khi chơi lại?"
];

function populateSuggestedQuestions() {
    const container = document.getElementById('suggested-questions');
    container.innerHTML = '';
    presetQuestions.forEach(q => {
        const span = document.createElement('span');
        span.className = 'suggestion-tag';
        span.innerText = q;
        span.onclick = () => {
            document.getElementById('chat-input').value = q;
            sendMessage();
        };
        container.appendChild(span);
    });
}

async function sendMessage() {
    const input = document.getElementById('chat-input');
    const msg = input.value.trim();
    if (!msg) return;
    
    appendMessage(msg, 'user');
    input.value = '';
    
    // Add loading
    const loadingId = 'loading-' + Date.now();
    appendMessage('...', 'advisor', loadingId);
    
    try {
        const res = await fetch('https://midas-game-1.onrender.com/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                userPrompt: msg,
                currentState: state,
                isTurnUpdate: false
            })
        });
        const data = await res.json();
        
        if (!res.ok) {
            throw new Error(data.reply || 'Server Error');
        }
        
        document.getElementById(loadingId).remove();
        appendMessage(data.reply, 'advisor');
    } catch (e) {
        document.getElementById(loadingId).remove();
        appendMessage("Xin lỗi bệ hạ, kết nối mạng gặp vấn đề. Thần không thể trả lời lúc này.", 'advisor');
    }
}

function appendMessage(text, role, id = null) {
    const box = document.getElementById('chat-box');
    const div = document.createElement('div');
    div.className = `message ${role}`;
    div.innerText = text;
    if (id) div.id = id;
    box.appendChild(div);
    box.scrollTop = box.scrollHeight;
}

// Initial UI
updateDashboard();
