// Dashboard module - CareerUp
window.CareerUpDashboard = (() => {
    
    // Core render function
    const render = (state) => {
        const dashboardView = document.getElementById('dashboard-view');
        if (!dashboardView) return;

        // Calculations for metrics
        const totalJobs = window.CareerUpData.jobs.length;
        const appliedJobsList = Object.keys(state.appliedJobs);
        const totalApplied = appliedJobsList.length;

        // Calculate DSA completion
        let totalDsaProblems = 0;
        window.CareerUpData.dsaSheet.forEach(t => {
            totalDsaProblems += t.problems.length;
        });
        const solvedDsaCount = state.dsaProgress.length;
        const dsaPercentage = totalDsaProblems > 0 ? Math.round((solvedDsaCount / totalDsaProblems) * 100) : 0;

        // Calculate Quiz completion
        const completedQuizzesCount = state.quizHistory.length;

        // Tracker stage counts
        const stages = {
            'Applied': 0,
            'Coding Round': 0,
            'Technical Interview': 0,
            'HR Interview': 0,
            'Offer': 0,
            'Rejected': 0
        };
        appliedJobsList.forEach(id => {
            const jobStatus = state.appliedJobs[id].status || 'Applied';
            if (stages[jobStatus] !== undefined) {
                stages[jobStatus]++;
            }
        });

        // Dashboard HTML layout structure
        dashboardView.innerHTML = `
            <div class="dashboard-grid">
                <!-- Top Welcome Banner -->
                <div class="col-12 glass-card stat-card" style="position: relative; overflow: hidden; background: linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(168, 85, 247, 0.05));">
                    <div style="flex-grow: 1;">
                        <h1 style="font-size: 2rem; font-weight: 800; margin-bottom: 8px; background: linear-gradient(135deg, var(--text-primary), var(--text-secondary)); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">
                            Welcome back, Swapnil!
                        </h1>
                        <p style="color: var(--text-secondary); max-width: 600px; line-height: 1.6;">
                            Your preparation is going strong. Take a mock test, check off your daily DSA problems, or scan your resume to prepare for upcoming company interviews.
                        </p>
                    </div>
                    <div class="badge-accent" style="padding: 12px 24px;">Level 5 Prep Level</div>
                </div>

                <!-- Stats summary columns -->
                <div class="col-3 glass-card stat-card">
                    <div class="stat-icon">
                        <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg>
                    </div>
                    <div class="stat-info">
                        <h3>${totalApplied}</h3>
                        <p>Jobs Applied</p>
                    </div>
                </div>

                <div class="col-3 glass-card stat-card">
                    <div class="stat-icon" style="color: var(--secondary); background: rgba(168, 85, 247, 0.1);">
                        <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>
                    </div>
                    <div class="stat-info">
                        <h3>${solvedDsaCount}/${totalDsaProblems}</h3>
                        <p>DSA Solved (${dsaPercentage}%)</p>
                    </div>
                </div>

                <div class="col-3 glass-card stat-card">
                    <div class="stat-icon" style="color: var(--success); background: rgba(16, 185, 129, 0.1);">
                        <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                    </div>
                    <div class="stat-info">
                        <h3>${completedQuizzesCount}</h3>
                        <p>Quizzes Passed</p>
                    </div>
                </div>

                <div class="col-3 glass-card stat-card">
                    <div class="stat-icon" style="color: var(--warning); background: rgba(245, 158, 11, 0.1);">
                        <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                    </div>
                    <div class="stat-info">
                        <h3>${state.resumeScore}%</h3>
                        <p>Resume Score</p>
                    </div>
                </div>

                <!-- Main Analysis Row: Resume Score and Funnel tracking -->
                <div class="col-8 glass-card">
                    <h2 style="font-size: 1.25rem; font-weight: 700; margin-bottom: 20px; display: flex; align-items: center; gap: 10px;">
                        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
                        Resume Grader & Feedback
                    </h2>
                    
                    <div style="display: flex; gap: 24px; flex-wrap: wrap;">
                        <div style="flex: 1; min-width: 250px;">
                            <p style="color: var(--text-secondary); font-size: 0.85rem; line-height: 1.6; margin-bottom: 16px;">
                                Paste your resume text below to scan for computer science domains, formatting, and structural checks. Get an immediate scoring metric and target enhancements.
                            </p>
                            <textarea id="resume-paste-area" placeholder="Paste your resume contents here... e.g. Skills: Java, React, SQL. Experience: Interned at tech company..." style="width: 100%; height: 180px; padding: 12px; border-radius: 12px; background: var(--bg-primary); border: 1px solid var(--border); color: var(--text-primary); resize: none; font-size: 0.85rem; outline: none; margin-bottom: 16px;"></textarea>
                            <button id="analyze-resume-btn" class="btn btn-primary w-full">Analyze My Resume</button>
                        </div>
                        
                        <!-- Feedback Panel -->
                        <div style="flex: 1; min-width: 250px; display: flex; flex-direction: column; justify-content: center; align-items: center; border-left: 1px dashed var(--border); padding-left: 24px;">
                            <!-- Dynamic Gauge -->
                            <div class="resume-gauge-wrapper" style="position: relative; width: 140px; height: 140px; margin-bottom: 16px;">
                                <svg width="140" height="140" viewBox="0 0 100 100">
                                    <circle cx="50" cy="50" r="40" fill="transparent" stroke="var(--border)" stroke-width="8"></circle>
                                    <circle id="gauge-progress-circle" cx="50" cy="50" r="40" fill="transparent" stroke="url(#indigoGrad)" stroke-width="8" stroke-dasharray="251.2" stroke-dashoffset="${251.2 - (251.2 * state.resumeScore) / 100}" stroke-linecap="round" transform="rotate(-90 50 50)"></circle>
                                    <defs>
                                        <linearGradient id="indigoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                                            <stop offset="0%" stop-color="var(--primary)"></stop>
                                            <stop offset="100%" stop-color="var(--secondary)"></stop>
                                        </linearGradient>
                                    </defs>
                                </svg>
                                <div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); text-align: center;">
                                    <span style="font-size: 1.8rem; font-weight: 800; color: var(--text-primary);">${state.resumeScore}</span>
                                    <span style="font-size: 0.8rem; display: block; color: var(--text-muted);">Score</span>
                                </div>
                            </div>
                            
                            <div id="resume-grader-feedback" style="width: 100%;">
                                <h4 style="font-size: 0.85rem; font-weight: 700; margin-bottom: 8px; color: var(--text-primary);">Recommendations:</h4>
                                <ul id="resume-tips-list" style="padding-left: 16px; font-size: 0.75rem; color: var(--text-secondary); display: flex; flex-direction: column; gap: 6px;">
                                    ${state.resumeTips.length > 0 
                                        ? state.resumeTips.map(tip => `<li>${tip}</li>`).join('')
                                        : `<li>No recommendations yet. Paste and run analysis.</li>`
                                    }
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Application tracker funnel visual -->
                <div class="col-4 glass-card" style="display: flex; flex-direction: column;">
                    <h2 style="font-size: 1.25rem; font-weight: 700; margin-bottom: 20px; display: flex; align-items: center; gap: 10px;">
                        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
                        Job Tracker Progress
                    </h2>
                    
                    <div style="flex-grow: 1; display: flex; flex-direction: column; justify-content: space-between; gap: 12px; padding: 10px 0;">
                        <!-- Applied -->
                        <div>
                            <div style="display: flex; justify-content: space-between; font-size: 0.8rem; font-weight: 700; margin-bottom: 6px;">
                                <span>Applied</span>
                                <span>${stages['Applied']} Jobs</span>
                            </div>
                            <div style="width: 100%; height: 10px; background: var(--bg-primary); border-radius: 5px; overflow: hidden;">
                                <div style="width: ${totalApplied > 0 ? (stages['Applied']/totalApplied)*100 : 0}%; height: 100%; background: var(--primary); border-radius: 5px;"></div>
                            </div>
                        </div>

                        <!-- Coding Test -->
                        <div>
                            <div style="display: flex; justify-content: space-between; font-size: 0.8rem; font-weight: 700; margin-bottom: 6px;">
                                <span>Coding Round</span>
                                <span>${stages['Coding Round']} Jobs</span>
                            </div>
                            <div style="width: 100%; height: 10px; background: var(--bg-primary); border-radius: 5px; overflow: hidden;">
                                <div style="width: ${totalApplied > 0 ? (stages['Coding Round']/totalApplied)*100 : 0}%; height: 100%; background: var(--secondary); border-radius: 5px;"></div>
                            </div>
                        </div>

                        <!-- Technical Interviews -->
                        <div>
                            <div style="display: flex; justify-content: space-between; font-size: 0.8rem; font-weight: 700; margin-bottom: 6px;">
                                <span>Tech / HR Interviews</span>
                                <span>${stages['Technical Interview'] + stages['HR Interview']} Jobs</span>
                            </div>
                            <div style="width: 100%; height: 10px; background: var(--bg-primary); border-radius: 5px; overflow: hidden;">
                                <div style="width: ${totalApplied > 0 ? ((stages['Technical Interview'] + stages['HR Interview'])/totalApplied)*100 : 0}%; height: 100%; background: var(--success); border-radius: 5px;"></div>
                            </div>
                        </div>

                        <!-- Offers -->
                        <div style="margin-top: 10px; padding: 12px; background: rgba(16, 185, 129, 0.08); border-radius: 12px; border: 1px solid rgba(16, 185, 129, 0.2); text-align: center;">
                            <span style="font-size: 0.75rem; font-weight: 600; color: var(--success); display: block; margin-bottom: 4px;">OFFERS CONVERTED</span>
                            <span style="font-size: 1.6rem; font-weight: 800; color: var(--success);">${stages['Offer']}</span>
                        </div>
                    </div>
                </div>
            </div>
        `;

        // Event listener for resume scan trigger
        document.getElementById('analyze-resume-btn').addEventListener('click', () => {
            const resumeText = document.getElementById('resume-paste-area').value.trim();
            if (!resumeText) {
                alert('Please paste your resume text first to parse.');
                return;
            }

            // Perform simple heuristic mock parsing
            let score = 30;
            const tips = [];

            // 1. Structure Checks
            if (resumeText.toLowerCase().includes('education')) { score += 10; } else { tips.push("Missing core heading: 'Education'"); }
            if (resumeText.toLowerCase().includes('skills')) { score += 15; } else { tips.push("Missing core heading: 'Skills'"); }
            if (resumeText.toLowerCase().includes('experience') || resumeText.toLowerCase().includes('intern')) { score += 15; } else { tips.push("Add details of any past professional experience or internships."); }
            if (resumeText.toLowerCase().includes('project')) { score += 15; } else { tips.push("Add a dedicated 'Projects' section to showcase code."); }

            // 2. Skill check keywords
            const techKeywords = ['react', 'node', 'javascript', 'python', 'java', 'sql', 'c++', 'aws', 'docker', 'git', 'dsa', 'data structures'];
            let keywordCount = 0;
            techKeywords.forEach(kw => {
                if (resumeText.toLowerCase().includes(kw)) {
                    keywordCount++;
                }
            });
            score += Math.min(keywordCount * 2, 10);
            if (keywordCount < 4) {
                tips.push("Keyword density low. Add core tech keywords (e.g. React, Python, Java, SQL, Git).");
            }

            // 3. Quantitative checks (metrics)
            const numbersFound = resumeText.match(/\d+%/g) || resumeText.match(/\d+\s*%/g) || resumeText.match(/reduced|increased|optimized|improved/i);
            if (numbersFound) {
                score += 5;
            } else {
                tips.push("Add quantitative metrics to describe achievements (e.g., 'Optimized response times by 20%').");
            }

            // Cap the score
            score = Math.min(score, 100);
            if (tips.length === 0) {
                tips.push("Excellent work! Your resume covers all core frameworks, sections, and metrics.");
            }

            // Save metrics to local storage state
            state.resumeScore = score;
            state.resumeTips = tips;
            localStorage.setItem('careerup_resume_score', score);
            localStorage.setItem('careerup_resume_tips', JSON.stringify(tips));

            // Alert sound or micro animation by re-drawing dashboard
            render(state);
        });
    };

    return { render };
})();
