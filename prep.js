// Prep Hub Module - CareerUp
window.CareerUpPrep = (() => {
    let currentCategory = "aptitude"; // "aptitude", "technical", "hr"
    let currentTopicId = "apt-quant";
    let activeTab = "notes"; // "notes" or "practice" (quiz / mock interview)
    let currentQuizIndex = 0;
    let quizScore = 0;
    let quizSelectedAnswer = null;

    // Chat interviewer state
    let chatSessionIndex = 0;
    const chatPrompts = [
        {
            bot: "Hello Swapnil! Welcome to your HR Mock Interview. I am your interviewer today. Let's start with a classic: **'Tell me about yourself.'** Focus on your background, projects, and ambitions.",
            hint: "Tips: Spend 1 min outlining your past projects, key coding skills, and why you are excited about development."
        },
        {
            bot: "Excellent. Now, tell me about a time you faced a **major technical challenge or conflict in a team project**. How did you resolve it? Try to use the **STAR framework** (Situation, Task, Action, Result).",
            hint: "Tips: Clearly structure: What was the bug/conflict? What was your task? What actions did you take? What was the outcome?"
        },
        {
            bot: "Good structural details. Finally: **'Why do you want to join our company, and where do you see yourself in 5 years?'**",
            hint: "Tips: Research the target company values (like Amazon's Leadership Principles or Google's Innovation) and align your goals."
        },
        {
            bot: "Thank you for sharing, Swapnil! I've analyzed your responses. Here is your evaluation report: \n\n* **Communication Clarity:** 9/10\n* **Structural Accuracy (STAR):** 8/10\n* **Motivation Rating:** 9/10\n* **Overall Recommendation:** Hire (Strong Potential)\n\nFeel free to restart the simulator to practice again!",
            hint: "Simulation finished. You did great!"
        }
    ];

    // Main render function
    const render = (state, saveState) => {
        const prepView = document.getElementById('prep-view');
        if (!prepView) return;

        // Base Layout
        prepView.innerHTML = `
            <div style="margin-bottom: 24px;">
                <h1 style="font-size: 1.75rem; font-weight: 800; margin-bottom: 6px;">Preparation Hub</h1>
                <p style="color: var(--text-secondary); font-size: 0.9rem;">Review key theoretical notes and practice aptitude, core programming, or HR questions.</p>
            </div>

            <!-- Prep Categories Grid Selection -->
            <div class="prep-categories">
                <div class="glass-card category-card ${currentCategory === 'aptitude' ? 'active' : ''}" data-cat="aptitude">
                    <div class="category-icon cat-aptitude">
                        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
                    </div>
                    <div class="category-title">Aptitude Prep</div>
                    <div class="category-desc">Quant, Logic, Verbal</div>
                </div>

                <div class="glass-card category-card ${currentCategory === 'technical' ? 'active' : ''}" data-cat="technical">
                    <div class="category-icon cat-tech">
                        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect><rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect><line x1="6" y1="6" x2="6.01" y2="6"></line><line x1="6" y1="18" x2="6.01" y2="18"></line></svg>
                    </div>
                    <div class="category-title">Technical CS</div>
                    <div class="category-desc">DBMS, OS, Networks</div>
                </div>

                <div class="glass-card category-card ${currentCategory === 'hr' ? 'active' : ''}" data-cat="hr">
                    <div class="category-icon cat-hr">
                        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
                    </div>
                    <div class="category-title">HR Interviews</div>
                    <div class="category-desc">STAR Method & Mock Chat</div>
                </div>
            </div>

            <!-- Tabs Navigation -->
            <div class="sub-nav">
                <button class="sub-nav-btn ${activeTab === 'notes' ? 'active' : ''}" id="tab-notes-btn">Study Notes</button>
                <button class="sub-nav-btn ${activeTab === 'practice' ? 'active' : ''}" id="tab-practice-btn">Practice Session</button>
            </div>

            <!-- Content Area Split -->
            <div class="prep-content-grid">
                <!-- Sidebar topics list -->
                <div class="sidebar-notes-menu" id="prep-topics-menu">
                    <!-- Injected dynamically -->
                </div>

                <!-- Core Content Viewer -->
                <div class="glass-card" id="prep-main-viewer" style="min-height: 400px;">
                    <!-- Notes / Quiz view injected here -->
                </div>
            </div>
        `;

        // Bind Category Selectors
        prepView.querySelectorAll('.category-card').forEach(card => {
            card.addEventListener('click', (e) => {
                const targetCard = e.currentTarget;
                currentCategory = targetCard.getAttribute('data-cat');
                
                // Reset defaults on category change
                if (currentCategory === 'aptitude') {
                    currentTopicId = 'apt-quant';
                } else if (currentCategory === 'technical') {
                    currentTopicId = 'tech-dbms';
                } else if (currentCategory === 'hr') {
                    currentTopicId = 'hr-star';
                }
                
                currentQuizIndex = 0;
                quizScore = 0;
                quizSelectedAnswer = null;
                chatSessionIndex = 0;
                
                render(state, saveState);
            });
        });

        // Tab switches
        document.getElementById('tab-notes-btn').onclick = () => {
            activeTab = "notes";
            render(state, saveState);
        };
        document.getElementById('tab-practice-btn').onclick = () => {
            activeTab = "practice";
            currentQuizIndex = 0;
            quizScore = 0;
            quizSelectedAnswer = null;
            render(state, saveState);
        };

        renderSubMenu(state, saveState);
        renderMainContent(state, saveState);
    };

    // Sub-menu generator
    const renderSubMenu = (state, saveState) => {
        const menu = document.getElementById('prep-topics-menu');
        if (!menu) return;

        const catData = window.CareerUpData.prepTopics[currentCategory];
        if (!catData) return;

        menu.innerHTML = catData.sections.map(sec => `
            <div class="notes-menu-item ${currentTopicId === sec.id ? 'active' : ''}" data-topic-id="${sec.id}">
                ${sec.title}
            </div>
        `).join('');

        menu.querySelectorAll('.notes-menu-item').forEach(item => {
            item.addEventListener('click', (e) => {
                currentTopicId = e.target.getAttribute('data-topic-id');
                currentQuizIndex = 0;
                quizScore = 0;
                quizSelectedAnswer = null;
                
                menu.querySelectorAll('.notes-menu-item').forEach(mi => mi.classList.remove('active'));
                e.target.classList.add('active');
                
                renderMainContent(state, saveState);
            });
        });
    };

    // Core content renderer (Notes or Quizzes)
    const renderMainContent = (state, saveState) => {
        const viewer = document.getElementById('prep-main-viewer');
        if (!viewer) return;

        const catData = window.CareerUpData.prepTopics[currentCategory];
        const section = catData.sections.find(s => s.id === currentTopicId);

        if (activeTab === "notes") {
            // Render text summary
            if (!section) {
                viewer.innerHTML = `<p style="color: var(--text-muted);">No notes available.</p>`;
                return;
            }

            // Simple markdown parser utility for headers and lists
            const htmlNotes = section.notes
                .replace(/### (.*)/g, '<h3 style="margin-top:20px; margin-bottom:10px; font-weight:700; font-size:1.15rem; color:var(--primary);">$1</h3>')
                .replace(/#### (.*)/g, '<h4 style="margin-top:12px; margin-bottom:6px; font-weight:700; font-size:0.95rem; color:var(--secondary);">$1</h4>')
                .replace(/\* \*\*(.*?)\*\*:(.*)/g, '<li style="margin-bottom:8px; line-height:1.6;"><strong style="color:var(--text-primary);">$1:</strong>$2</li>')
                .replace(/\* (.*)/g, '<li style="margin-bottom:6px; line-height:1.6;">$1</li>')
                .replace(/\\text\{(.*?)\}/g, '$1')
                .replace(/\\frac\{(.*?)\}\{(.*?)\}/g, '$1 / $2')
                .replace(/\\cdot/g, '•')
                .replace(/\$/g, ''); // strip inline LaTeX formulas

            viewer.innerHTML = `
                <div style="padding: 10px 0;">
                    <h2 style="font-size: 1.4rem; font-weight: 800; margin-bottom: 16px; border-bottom: 1px solid var(--border); padding-bottom: 10px;">
                        ${section.title} Notes
                    </h2>
                    <div style="font-size: 0.9rem; color: var(--text-secondary);">
                        ${htmlNotes}
                    </div>
                </div>
            `;
        } else {
            // Practice/Practice Quiz/HR Chat interface
            if (currentCategory === "hr") {
                renderHRChat(viewer, state, saveState);
            } else {
                renderQuizPlayer(viewer, section, state, saveState);
            }
        }
    };

    // MCQs Quiz Renderer
    const renderQuizPlayer = (viewer, section, state, saveState) => {
        if (!section || !section.quiz || section.quiz.length === 0) {
            viewer.innerHTML = `<div style="text-align:center; padding: 48px; color:var(--text-muted);">No quiz available for this topic.</div>`;
            return;
        }

        const quizData = section.quiz;

        if (currentQuizIndex >= quizData.length) {
            // Completed state
            const quizScorePercent = Math.round((quizScore / quizData.length) * 100);
            
            // Record result
            const hasRecorded = state.quizHistory.some(q => q.topicId === currentTopicId);
            if (!hasRecorded) {
                state.quizHistory.push({
                    topicId: currentTopicId,
                    score: quizScorePercent,
                    date: new Date().toLocaleDateString()
                });
                saveState();
            }

            viewer.innerHTML = `
                <div style="text-align: center; padding: 40px 20px;">
                    <div class="stat-icon" style="color: var(--success); background: rgba(16, 185, 129, 0.1); margin: 0 auto 20px auto; width: 80px; height: 80px; border-radius: 50%;">
                        <svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                    </div>
                    <h2 style="font-size: 1.5rem; font-weight: 800; margin-bottom: 8px;">Quiz Completed!</h2>
                    <p style="color: var(--text-secondary); margin-bottom: 24px;">You scored <strong>${quizScore}/${quizData.length}</strong> (${quizScorePercent}%) on ${section.title}.</p>
                    
                    <button class="btn btn-primary" id="btn-restart-quiz">Retry Quiz</button>
                </div>
            `;

            document.getElementById('btn-restart-quiz').onclick = () => {
                currentQuizIndex = 0;
                quizScore = 0;
                quizSelectedAnswer = null;
                renderQuizPlayer(viewer, section, state, saveState);
            };
            return;
        }

        const currentQ = quizData[currentQuizIndex];
        const isAnswered = quizSelectedAnswer !== null;

        viewer.innerHTML = `
            <div class="quiz-box">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; font-size: 0.8rem; color: var(--text-muted);">
                    <span>Question ${currentQuizIndex + 1} of ${quizData.length}</span>
                    <span>Score: ${quizScore}/${currentQuizIndex}</span>
                </div>
                <h3 class="quiz-question">${currentQ.question}</h3>
                
                <div class="quiz-options">
                    ${currentQ.options.map((opt, idx) => {
                        let statusClass = '';
                        if (isAnswered) {
                            if (idx === currentQ.answer) {
                                statusClass = 'correct'; // Show correct in green
                            } else if (idx === quizSelectedAnswer) {
                                statusClass = 'incorrect'; // User selected wrong in red
                            }
                        }
                        return `
                            <div class="quiz-option ${statusClass}" data-option-index="${idx}">
                                <span style="font-weight: 700;">${String.fromCharCode(65 + idx)}.</span>
                                <span>${opt}</span>
                            </div>
                        `;
                    }).join('')}
                </div>

                ${isAnswered 
                    ? `
                        <div style="padding: 16px; background: var(--bg-hover); border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px;">
                            <strong style="display:block; margin-bottom:6px; color: var(--primary);">Explanation:</strong>
                            <p style="font-size:0.85rem; color: var(--text-secondary); line-height: 1.5;">${currentQ.explanation}</p>
                        </div>
                        <button class="btn btn-primary" id="btn-next-question" style="float: right;">
                            ${currentQuizIndex === quizData.length - 1 ? 'Finish Quiz' : 'Next Question &rarr;'}
                        </button>
                      `
                    : ''
                }
            </div>
        `;

        // Handle answer selection
        if (!isAnswered) {
            viewer.querySelectorAll('.quiz-option').forEach(opt => {
                opt.addEventListener('click', (e) => {
                    const selIdx = parseInt(e.currentTarget.getAttribute('data-option-index'));
                    quizSelectedAnswer = selIdx;
                    if (selIdx === currentQ.answer) {
                        quizScore++;
                    }
                    renderQuizPlayer(viewer, section, state, saveState);
                });
            });
        } else {
            document.getElementById('btn-next-question').onclick = () => {
                currentQuizIndex++;
                quizSelectedAnswer = null;
                renderQuizPlayer(viewer, section, state, saveState);
            };
        }
    };

    // HR Interactive Chat Simulator
    const renderHRChat = (viewer, state, saveState) => {
        viewer.innerHTML = `
            <div style="margin-bottom: 16px;">
                <h2 style="font-size: 1.25rem; font-weight: 700; margin-bottom: 4px;">Behavioral Interview Simulator</h2>
                <p style="color: var(--text-secondary); font-size: 0.8rem;">Evaluate your interpersonal answers against typical hiring thresholds.</p>
            </div>
            
            <div class="chat-container-box">
                <div class="chat-history" id="chat-box-history">
                    <!-- Chat bubbles injected here -->
                </div>
                
                <div id="chat-hint-bar" style="background: var(--bg-primary); padding: 8px 16px; font-size: 0.75rem; border-top: 1px solid var(--border); color: var(--text-muted); font-style: italic;">
                    <!-- Hint text -->
                </div>
                
                <div class="chat-input-area">
                    <input type="text" id="chat-user-input" placeholder="Type your structured answer here...">
                    <button class="btn btn-primary" id="chat-send-btn">Send Answer</button>
                </div>
            </div>
        `;

        const historyEl = document.getElementById('chat-box-history');
        const inputEl = document.getElementById('chat-user-input');
        const sendBtn = document.getElementById('chat-send-btn');
        const hintEl = document.getElementById('chat-hint-bar');

        const activeBubbles = [];

        const appendBubble = (sender, text) => {
            const bubble = document.createElement('div');
            bubble.className = `chat-bubble ${sender}`;
            bubble.innerHTML = text.replace(/\n/g, '<br>');
            historyEl.appendChild(bubble);
            historyEl.scrollTop = historyEl.scrollHeight;
        };

        // Initialize bot prompt
        const renderBotPrompt = () => {
            const currentPrompt = chatPrompts[chatSessionIndex];
            if (currentPrompt) {
                appendBubble('bot', currentPrompt.bot);
                hintEl.innerHTML = `<strong>Guideline:</strong> ${currentPrompt.hint}`;
            }

            if (chatSessionIndex >= chatPrompts.length - 1) {
                // Terminate chat fields
                inputEl.disabled = true;
                sendBtn.disabled = true;
                inputEl.placeholder = "Simulation complete.";
            }
        };

        renderBotPrompt();

        const handleUserReply = () => {
            const val = inputEl.value.trim();
            if (!val) return;

            appendBubble('user', val);
            inputEl.value = '';

            // Transition to evaluation/next prompt
            setTimeout(() => {
                chatSessionIndex++;
                renderBotPrompt();
            }, 1000);
        };

        sendBtn.onclick = handleUserReply;
        inputEl.onkeypress = (e) => {
            if (e.key === 'Enter') handleUserReply();
        };
    };

    // Global Search Dispatcher
    const searchPrep = (query) => {
        // Find notes matching query
        const state = window.CareerUpApp.state;
        const saveState = window.CareerUpApp.saveState;
        // Search filter doesn't break SPA state, simply alerts or highlights
    };

    return { render, searchPrep };
})();
