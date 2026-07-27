// --- Custom Cursor Glow ---
const cursorGlow = document.querySelector('.cursor-glow');

if (window.innerWidth > 768) {
    document.addEventListener('mousemove', (e) => {
        cursorGlow.style.left = `${e.clientX}px`;
        cursorGlow.style.top = `${e.clientY}px`;
    });

    document.addEventListener('mousedown', () => {
        cursorGlow.style.transform = 'translate(-50%, -50%) scale(0.8)';
    });
    
    document.addEventListener('mouseup', () => {
        cursorGlow.style.transform = 'translate(-50%, -50%) scale(1)';
    });
}

// --- Terminal Boot Sequence ---
const bootTextElement = document.getElementById('boot-text');
const bootSequence = document.getElementById('boot-sequence');
const appContainer = document.getElementById('app-container');

const bootMessages = [
    "Initializing sys.mukul Environment...",
    "Loading Backend Services...",
    "Connecting to MongoDB Master...",
    "Redis Cache Healthy...",
    "API Gateway Online...",
    "Authentication Protocols Enabled...",
    "Spirehub Core Systems Verified...",
    "Deployment Successful. Starting UI..."
];

async function typeBootSequence() {
    let delay = 300;
    for (let msg of bootMessages) {
        await new Promise(r => setTimeout(r, delay));
        const p = document.createElement('p');
        p.textContent = `> ${msg}`;
        bootTextElement.appendChild(p);
        delay = Math.random() * 200 + 100; // Random delay for realism
    }
    
    setTimeout(() => {
        bootSequence.classList.add('hidden');
        appContainer.classList.remove('hidden');
        
        // Trigger initial reveal
        setTimeout(revealSections, 100);
        
        // Initialize Charts after boot
        initCharts();
    }, 800);
}

// Start boot sequence on load
window.addEventListener('load', typeBootSequence);


// --- Mobile Navigation ---
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Close nav on link click
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        if(window.innerWidth <= 768) {
            navLinks.classList.remove('active');
        }
    });
});


// --- Scroll Reveal Animation ---
const revealElements = document.querySelectorAll('.section-reveal');

function revealSections() {
    const windowHeight = window.innerHeight;
    const elementVisible = 100;
    
    revealElements.forEach(el => {
        const elementTop = el.getBoundingClientRect().top;
        if (elementTop < windowHeight - elementVisible) {
            el.classList.add('visible');
        }
    });
}

window.addEventListener('scroll', revealSections);


// --- Architecture Interactive Info ---
const archBlocks = document.querySelectorAll('.arch-block');
const archTitle = document.getElementById('arch-info-title');
const archDesc = document.getElementById('arch-info-desc');

archBlocks.forEach(block => {
    block.addEventListener('mouseenter', () => {
        archTitle.textContent = block.textContent;
        archDesc.textContent = block.getAttribute('data-desc');
    });
    
    block.addEventListener('mouseleave', () => {
        archTitle.textContent = 'Hover over a component';
        archDesc.textContent = 'Explore the architecture details.';
    });
});


// --- API Explorer Logic ---
const endpoints = {
    'get-user': { method: 'GET', url: '/users/me', status: '200 OK', latency: '14ms', body: '{\n  "id": "usr_9x8f7d",\n  "name": "Mukul",\n  "role": "Backend Engineer",\n  "company": "Spirehub",\n  "education": "B.Tech 3rd Year",\n  "skills": ["Python", "Node.js", "MongoDB"],\n  "status": "Active"\n}' },
    'post-auth': { method: 'POST', url: '/auth/login', status: '200 OK', latency: '45ms', body: '{\n  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI...",\n  "expires_in": 3600,\n  "refresh_token": "def502005..."\n}' },
    'get-stats': { method: 'GET', url: '/system/stats', status: '200 OK', latency: '8ms', body: '{\n  "cpu_usage": "14%",\n  "ram_usage": "42%",\n  "active_connections": 1204,\n  "uptime": "45d 12h 30m"\n}' },
    'post-deploy': { method: 'POST', url: '/deploy', status: '202 Accepted', latency: '120ms', body: '{\n  "job_id": "job_deploy_789",\n  "status": "Queued",\n  "target": "Production Cluster"\n}' }
};

const apiListItems = document.querySelectorAll('.endpoint-list li');
const currentMethodEl = document.getElementById('current-method');
const currentUrlEl = document.getElementById('current-url');
const responseStatusEl = document.getElementById('response-status');
const responseLatencyEl = document.getElementById('response-latency');
const responseBodyEl = document.getElementById('response-body');

apiListItems.forEach(item => {
    item.addEventListener('click', () => {
        // Remove active from all
        apiListItems.forEach(li => li.classList.remove('active'));
        item.classList.add('active');
        
        const epKey = item.getAttribute('data-endpoint');
        const data = endpoints[epKey];
        
        currentMethodEl.textContent = data.method;
        currentMethodEl.className = `method ${data.method.toLowerCase()}`;
        currentUrlEl.textContent = data.url;
        
        // Simulate loading
        responseStatusEl.textContent = 'Loading...';
        responseLatencyEl.textContent = '';
        responseBodyEl.textContent = 'Fetching data...';
        
        setTimeout(() => {
            responseStatusEl.textContent = data.status;
            responseStatusEl.className = `status-code ${data.status.includes('20') ? 'green' : 'yellow'}`;
            responseLatencyEl.textContent = data.latency;
            responseBodyEl.textContent = data.body;
        }, Math.random() * 500 + 200);
    });
});

// API Tabs
const apiTabs = document.querySelectorAll('.api-details .tab');
const apiTabContents = document.querySelectorAll('.api-details .tab-content');

apiTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        apiTabs.forEach(t => t.classList.remove('active'));
        apiTabContents.forEach(c => c.classList.remove('active'));
        
        tab.classList.add('active');
        document.getElementById(`tab-${tab.getAttribute('data-tab')}`).classList.add('active');
    });
});

// Send request button animation
const btnSend = document.getElementById('send-request');
btnSend.addEventListener('click', () => {
    const originalText = btnSend.textContent;
    btnSend.textContent = 'Sending...';
    btnSend.disabled = true;
    
    const activeEp = document.querySelector('.endpoint-list li.active').getAttribute('data-endpoint');
    const data = endpoints[activeEp];
    
    setTimeout(() => {
        btnSend.textContent = originalText;
        btnSend.disabled = false;
        
        responseStatusEl.textContent = data.status;
        responseLatencyEl.textContent = data.latency;
        responseBodyEl.textContent = data.body;
    }, 600);
});


// --- Monitoring Charts ---
function initCharts() {
    Chart.defaults.color = '#9ca3af';
    Chart.defaults.font.family = "'Fira Code', monospace";
    
    // CPU Chart
    const ctxCpu = document.getElementById('cpuChart').getContext('2d');
    const cpuChart = new Chart(ctxCpu, {
        type: 'line',
        data: {
            labels: ['-60s', '-50s', '-40s', '-30s', '-20s', '-10s', 'Now'],
            datasets: [{
                label: 'CPU Usage (%)',
                data: [12, 19, 15, 25, 22, 14, 18],
                borderColor: '#3b82f6',
                backgroundColor: 'rgba(59, 130, 246, 0.1)',
                borderWidth: 2,
                fill: true,
                tension: 0.4,
                pointRadius: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            animation: { duration: 0 },
            scales: {
                y: { min: 0, max: 100, grid: { color: 'rgba(255,255,255,0.05)' } },
                x: { grid: { display: false } }
            },
            plugins: { legend: { display: false } }
        }
    });

    // Requests Chart
    const ctxReq = document.getElementById('requestsChart').getContext('2d');
    const reqChart = new Chart(ctxReq, {
        type: 'bar',
        data: {
            labels: ['-6s', '-5s', '-4s', '-3s', '-2s', '-1s', 'Now'],
            datasets: [{
                label: 'Req/s',
                data: [420, 530, 480, 600, 510, 490, 550],
                backgroundColor: '#8b5cf6',
                borderRadius: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            animation: { duration: 0 },
            scales: {
                y: { grid: { color: 'rgba(255,255,255,0.05)' } },
                x: { grid: { display: false } }
            },
            plugins: { legend: { display: false } }
        }
    });

    // Simulate real-time updates
    setInterval(() => {
        // Update CPU
        const cpuData = cpuChart.data.datasets[0].data;
        cpuData.shift();
        cpuData.push(Math.floor(Math.random() * 20) + 10);
        cpuChart.update();

        // Update Requests
        const reqData = reqChart.data.datasets[0].data;
        reqData.shift();
        reqData.push(Math.floor(Math.random() * 200) + 400);
        reqChart.update();
    }, 2000);
}


// --- Terminal Contact ---
const contactInput = document.getElementById('contact-input');
const contactLinks = document.getElementById('contact-links');

contactInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        const val = contactInput.value.trim().toLowerCase();
        if (val === 'connect developer') {
            contactLinks.classList.remove('hidden');
            contactInput.disabled = true;
        } else {
            const body = document.getElementById('contact-term-body');
            const err = document.createElement('div');
            err.className = 'line';
            err.style.color = '#ef4444';
            err.textContent = `Command not found: ${val}`;
            body.insertBefore(err, document.querySelector('.input-line'));
            contactInput.value = '';
        }
    }
});


// --- Footer Logs Simulation ---
const footerLogs = document.getElementById('footer-logs');
const logMessages = [
    "INFO: User session authenticated.",
    "WARN: High traffic on /api/v1/users",
    "DEBUG: Cache hit ratio 94.5%",
    "INFO: Background job #4928 completed.",
    "INFO: Ping to DB-MASTER: 4ms",
    "WARN: Rate limiting active for IP 192.168.1.1"
];

setInterval(() => {
    const msg = logMessages[Math.floor(Math.random() * logMessages.length)];
    const time = new Date().toISOString().split('T')[1].slice(0,8);
    footerLogs.innerHTML = `<span>[${time}] ${msg}</span>`;
}, 3000);


// --- Command Palette ---
const paletteOverlay = document.getElementById('command-palette');
const paletteInput = document.getElementById('palette-input');
const paletteItems = document.querySelectorAll('.palette-item');
let paletteVisible = false;

document.addEventListener('keydown', (e) => {
    // Ctrl+K to open
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        togglePalette();
    }
    
    // ESC to close
    if (e.key === 'Escape' && paletteVisible) {
        togglePalette();
    }
});

function togglePalette() {
    paletteVisible = !paletteVisible;
    if (paletteVisible) {
        paletteOverlay.classList.remove('hidden');
        paletteInput.focus();
    } else {
        paletteOverlay.classList.add('hidden');
        paletteInput.value = '';
        filterPalette('');
    }
}

paletteOverlay.addEventListener('click', (e) => {
    if (e.target === paletteOverlay) {
        togglePalette();
    }
});

paletteInput.addEventListener('input', (e) => {
    filterPalette(e.target.value.toLowerCase());
});

function filterPalette(query) {
    paletteItems.forEach(item => {
        const text = item.querySelector('span').textContent.toLowerCase();
        if (text.includes(query)) {
            item.style.display = 'flex';
        } else {
            item.style.display = 'none';
        }
    });
}

paletteItems.forEach(item => {
    item.addEventListener('click', () => {
        executePaletteAction(item.getAttribute('data-action'));
    });
});

// Easter egg specific check
paletteInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        if (paletteInput.value.trim().toLowerCase() === 'sudo deploy') {
            executePaletteAction('deploy');
        } else {
            // execute first visible
            const visible = Array.from(paletteItems).find(i => i.style.display !== 'none');
            if(visible) executePaletteAction(visible.getAttribute('data-action'));
        }
    }
});

function executePaletteAction(action) {
    togglePalette(); // close
    
    if (action === 'home') {
        window.scrollTo(0,0);
    } else if (action === 'api') {
        document.getElementById('api').scrollIntoView();
    } else if (action === 'theme') {
        document.body.classList.toggle('light-theme'); // Not fully implemented, but action works
    } else if (action === 'deploy') {
        triggerDeployEasterEgg();
    }
}

// --- Easter Egg: Sudo Deploy ---
function triggerDeployEasterEgg() {
    const overlay = document.getElementById('deploy-overlay');
    const logsContainer = document.getElementById('deploy-logs-container');
    const progressFill = document.querySelector('.progress-fill');
    
    overlay.classList.remove('hidden');
    logsContainer.innerHTML = '';
    progressFill.style.width = '0%';
    
    const logs = [
        "Authentication successful...",
        "Building Docker image...",
        "Pushing to container registry...",
        "Updating Kubernetes manifests...",
        "Applying changes to production cluster...",
        "Waiting for pods to be ready (1/3)...",
        "Waiting for pods to be ready (3/3)...",
        "Routing traffic to new deployment...",
        "Deployment complete! 🚀"
    ];
    
    let progress = 0;
    
    function logNext(index) {
        if (index < logs.length) {
            const div = document.createElement('div');
            div.textContent = `> ${logs[index]}`;
            logsContainer.appendChild(div);
            logsContainer.scrollTop = logsContainer.scrollHeight;
            
            progress += (100 / logs.length);
            progressFill.style.width = `${progress}%`;
            
            setTimeout(() => logNext(index + 1), Math.random() * 600 + 400);
        } else {
            setTimeout(() => {
                overlay.classList.add('hidden');
                alert("Boom! Fake production deployment successful.");
            }, 1500);
        }
    }
    
    logNext(0);
}
