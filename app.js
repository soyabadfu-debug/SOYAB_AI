document.addEventListener('DOMContentLoaded', () => {
    const userInput = document.getElementById('userInput');
    const sendBtn = document.getElementById('sendBtn');
    const voiceBtn = document.getElementById('voiceBtn');
    const outputConsole = document.getElementById('outputConsole');
    const voiceWave = document.getElementById('voiceWave');
    const agentBtns = document.querySelectorAll('.agent-btn');
    const statusText = document.querySelector('.status-text');

    let currentAgent = 'soyab';
    let isListening = false;

    // Agent specific responses & personalities
    const responses = {
        soyab: [
            "Neural core stable, Chief. All background Android services are optimized.",
            "Executing automated task sequences on Samsung S23 kernel architecture.",
            "Autonomous routine loaded successfully. Standing by for your next directive."
        ],
        tech: [
            "Analyzing system stack, Gradle builds, and memory allocation profiles.",
            "Performance metrics nominal. CPU throttling disabled via kernel hooks.",
            "Executing deep diagnostics. No anomalies detected in runtime environment."
        ],
        research: [
            "Synthesizing global data points and neural network archives.",
            "Information retrieved successfully. Cross-referencing secondary sources.",
            "Deep web query completed. Compiling structured insights for review."
        ],
        strategic: [
            "Formulating high-level operational roadmap and risk mitigation matrix.",
            "Resource allocation optimized for maximum efficiency and execution speed.",
            "Long-term objective parameters locked. Proceeding with calculated precision."
        ]
    };

    // Switch agents
    agentBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            agentBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentAgent = btn.getAttribute('data-agent');
            
            const agentNames = {
                soyab: 'SOYAB CORE // ACTIVE',
                tech: 'TECH AGENT // DIAGNOSTICS',
                research: 'RESEARCH AGENT // ACTIVE',
                strategic: 'STRATEGIC // TACTICAL'
            };
            statusText.textContent = agentNames[currentAgent] || 'SOYAB CORE // ACTIVE';
            
            appendMessage(btn.textContent, `Switched context to ${btn.textContent} specialist agent. Ready for instructions, Chief.`, true);
        });
    });

    // Send message handler
    function handleSend() {
        const text = userInput.value.trim();
        if (!text) return;

        // User message
        appendMessage('CHIEF', text, false);
        userInput.value = '';

        // Trigger voice wave animation
        activateVoiceWave(2000);

        // AI Response simulation
        setTimeout(() => {
            const agentPool = responses[currentAgent] || responses.soyab;
            const randomReply = agentPool[Math.floor(Math.random() * agentPool.length)];
            appendMessage(currentAgent.toUpperCase() + ' AI', randomReply, true);
        }, 800);
    }

    sendBtn.addEventListener('click', handleSend);
    userInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSend();
    });

    // Voice button toggle simulation
    voiceBtn.addEventListener('click', () => {
        isListening = !isListening;
        if (isListening) {
            voiceBtn.classList.add('active');
            voiceWave.classList.add('active');
            statusText.textContent = 'LISTENING... (SOUTH AFRICAN NEURAL SYNC)';
            userInput.placeholder = "Listening to your voice command...";
        } else {
            voiceBtn.classList.remove('active');
            voiceWave.classList.remove('active');
            statusText.textContent = 'SOYAB CORE // ACTIVE';
            userInput.placeholder = "Ask SOYAB AI anything...";
            
            // Simulate voice input captured
            userInput.value = "Optimize system performance and clear cache.";
            handleSend();
        }
    });

    // Helper to append messages
    function appendMessage(sender, text, isAi) {
        const msgDiv = document.createElement('div');
        msgDiv.className = `message ${isAi ? 'ai-msg' : 'user-msg'}`;
        
        msgDiv.innerHTML = `
            <span class="agent-tag">${sender}</span>
            <p>${escapeHtml(text)}</p>
        `;
        
        outputConsole.appendChild(msgDiv);
        outputConsole.scrollTop = outputConsole.scrollHeight;
    }

    // Activate voice wave temporarily
    function activateVoiceWave(duration) {
        voiceWave.classList.add('active');
        setTimeout(() => {
            if (!isListening) {
                voiceWave.classList.remove('active');
            }
        }, duration);
    }

    // Basic HTML escape for safety
    function escapeHtml(str) {
        return str.replace(/&/g, "&amp;")
                  .replace(/</g, "&lt;")
                  .replace(/>/g, "&gt;")
                  .replace(/"/g, "&quot;")
                  .replace(/'/g, "&#039;");
    }
});
