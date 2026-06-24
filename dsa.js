// Dedicated DSA Module - CareerUp
window.CareerUpDSA = (() => {
    let currentTopicIndex = 0;
    let selectedProblem = null;
    let currentSearchQuery = "";

    // Render list structure
    const render = (state, saveState) => {
        const dsaView = document.getElementById('dsa-view');
        if (!dsaView) return;

        // Base frame layout
        dsaView.innerHTML = `
            <div style="margin-bottom: 24px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px;">
                <div>
                    <h1 style="font-size: 1.75rem; font-weight: 800; margin-bottom: 6px;">DSA Interview Sheet</h1>
                    <p style="color: var(--text-secondary); font-size: 0.9rem;">Complete topic-wise sheets and execute code directly in our mock compiler playground.</p>
                </div>
                <div class="badge-accent">Coding Sandbox</div>
            </div>

            <!-- List of DSA Topics -->
            <div class="dsa-sheet-container" id="dsa-topics-list">
                <!-- Topics lists injected here -->
            </div>

            <!-- Playground section -->
            <div class="glass-card" id="dsa-playground-section" style="margin-top: 32px; display: none;">
                <!-- Compiler workspace template -->
            </div>
        `;

        renderTopicsList(state, saveState);
        
        if (selectedProblem) {
            renderPlayground(state, saveState);
        }
    };

    // Render Topic Accordions
    const renderTopicsList = (state, saveState) => {
        const container = document.getElementById('dsa-topics-list');
        if (!container) return;

        const sheetData = window.CareerUpData.dsaSheet;

        container.innerHTML = sheetData.map((topicItem, topicIdx) => {
            // Count progress per topic
            const totalInTopic = topicItem.problems.length;
            let solvedInTopic = 0;
            topicItem.problems.forEach(p => {
                if (state.dsaProgress.includes(p.id)) {
                    solvedInTopic++;
                }
            });
            const percent = totalInTopic > 0 ? Math.round((solvedInTopic / totalInTopic) * 100) : 0;

            return `
                <div class="dsa-topic-card">
                    <div class="dsa-topic-header" data-topic-index="${topicIdx}">
                        <div class="dsa-topic-info">
                            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.5" class="accordion-arrow"><polyline points="6 9 12 15 18 9"></polyline></svg>
                            <span style="font-weight: 800; font-size: 1rem; color: var(--text-primary);">${topicItem.topic}</span>
                        </div>
                        <div style="display: flex; align-items: center; gap: 16px;">
                            <span style="font-size: 0.8rem; font-weight: 700; color: var(--text-secondary);">${solvedInTopic}/${totalInTopic} Solved</span>
                            <div class="dsa-progress-bar-bg">
                                <div class="dsa-progress-bar-fill" style="width: ${percent}%;"></div>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Problems tables -->
                    <div class="dsa-problems-table-wrapper ${currentTopicIndex === topicIdx ? 'active' : ''}">
                        <table class="dsa-table">
                            <thead>
                                <tr>
                                    <th width="8%">Status</th>
                                    <th>Problem Name</th>
                                    <th width="15%">Difficulty</th>
                                    <th width="20%">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${topicItem.problems.map(prob => {
                                    const isSolved = state.dsaProgress.includes(prob.id);
                                    const diffClass = `dsa-difficulty-${prob.difficulty.toLowerCase()}`;
                                    
                                    return `
                                        <tr data-problem-id="${prob.id}">
                                            <td>
                                                <input type="checkbox" class="dsa-checkbox" data-prob-id="${prob.id}" ${isSolved ? 'checked' : ''} style="width:18px; height:18px; cursor:pointer;">
                                            </td>
                                            <td style="font-weight: 600;">${prob.title}</td>
                                            <td><span class="${diffClass}">${prob.difficulty}</span></td>
                                            <td>
                                                <div style="display:flex; gap: 8px;">
                                                    <button class="btn btn-secondary btn-dsa-solve" data-prob-id="${prob.id}" style="padding: 4px 10px; font-size: 0.75rem;">Practice</button>
                                                    <button class="btn btn-outline btn-dsa-solution" data-prob-id="${prob.id}" style="padding: 4px 10px; font-size: 0.75rem;">View Solution</button>
                                                </div>
                                            </td>
                                        </tr>
                                    `;
                                }).join('')}
                            </tbody>
                        </table>
                    </div>
                </div>
            `;
        }).join('');

        // Wire topic header toggles
        container.querySelectorAll('.dsa-topic-header').forEach(header => {
            header.addEventListener('click', (e) => {
                const idx = parseInt(e.currentTarget.getAttribute('data-topic-index'));
                currentTopicIndex = currentTopicIndex === idx ? -1 : idx;
                render(state, saveState);
            });
        });

        // Wire checkbox state listeners
        container.querySelectorAll('.dsa-checkbox').forEach(cb => {
            cb.addEventListener('change', (e) => {
                const probId = e.target.getAttribute('data-prob-id');
                const isChecked = e.target.checked;
                
                if (isChecked) {
                    if (!state.dsaProgress.includes(probId)) {
                        state.dsaProgress.push(probId);
                    }
                } else {
                    const idx = state.dsaProgress.indexOf(probId);
                    if (idx > -1) {
                        state.dsaProgress.splice(idx, 1);
                    }
                }
                saveState();
                render(state, saveState); // triggers immediate header percentage and checkbox redraws
            });
        });

        // Wire Solve sandbox triggers
        container.querySelectorAll('.btn-dsa-solve').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const probId = e.target.getAttribute('data-prob-id');
                loadProblem(probId, state, saveState);
            });
        });

        // Solution viewer reveal
        container.querySelectorAll('.btn-dsa-solution').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const probId = e.target.getAttribute('data-prob-id');
                const sheetData = window.CareerUpData.dsaSheet;
                let foundProb = null;
                sheetData.forEach(t => {
                    const p = t.problems.find(p => p.id === probId);
                    if (p) foundProb = p;
                });
                if (foundProb) {
                    alert(`Reference Solution:\n\n${foundProb.solution}`);
                }
            });
        });
    };

    // Load problem directly in the runner workspace
    const loadProblem = (probId, state, saveState) => {
        const sheetData = window.CareerUpData.dsaSheet;
        selectedProblem = null;
        
        sheetData.forEach(t => {
            const p = t.problems.find(p => p.id === probId);
            if (p) selectedProblem = p;
        });

        if (selectedProblem) {
            render(state, saveState);
            const playArea = document.getElementById('dsa-playground-section');
            playArea.style.display = 'block';
            playArea.scrollIntoView({ behavior: 'smooth' });
        }
    };

    // Render workspace compiler UI
    const renderPlayground = (state, saveState) => {
        const playArea = document.getElementById('dsa-playground-section');
        if (!playArea || !selectedProblem) return;

        playArea.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid var(--border); padding-bottom:16px; margin-bottom:20px;">
                <div>
                    <span style="font-size:0.75rem; color:var(--primary); font-weight:700;">ACTIVE CODING PLAYGROUND</span>
                    <h2 style="font-size:1.3rem; font-weight:800;">${selectedProblem.title}</h2>
                </div>
                <button class="icon-btn" id="close-playground-btn" style="border-radius:50%;" title="Close Playground">&times;</button>
            </div>

            <!-- Problem statement -->
            <div style="padding:16px; background:var(--bg-primary); border-radius:12px; margin-bottom:20px; font-size:0.9rem; line-height:1.6; border-left:4px solid var(--primary);">
                <strong>Problem Description:</strong>
                <p style="margin-top:6px; color:var(--text-secondary);">${selectedProblem.description}</p>
            </div>

            <!-- Code Sandbox Split Workspace -->
            <div class="sandbox-split">
                <!-- Code Editor -->
                <div class="editor-box">
                    <div class="editor-header">
                        <span class="editor-lang">JAVASCRIPT (ES6)</span>
                        <button class="btn btn-primary" id="btn-run-code" style="padding:6px 14px; font-size:0.8rem;">Run Code</button>
                    </div>
                    <textarea class="editor-textarea" id="sandbox-textarea-code" spellcheck="false">${selectedProblem.starterCode}</textarea>
                </div>

                <!-- Exec Output -->
                <div class="sandbox-output">
                    <div class="sandbox-output-header">
                        <span>CONSOLE TEST RUNNER</span>
                        <span style="color:var(--text-muted); font-size:0.7rem;">Dynamic Evaluator</span>
                    </div>
                    <div class="sandbox-output-content" id="sandbox-output-logs">Run your Javascript algorithm above to execute pre-compiled verification test cases...</div>
                </div>
            </div>
        `;

        // Wire Close Workspace action
        document.getElementById('close-playground-btn').onclick = () => {
            selectedProblem = null;
            playArea.style.display = 'none';
        };

        // Wire execution trigger
        document.getElementById('btn-run-code').onclick = () => {
            executeCode(state, saveState);
        };
    };

    // Safe compile and runner logic
    const executeCode = (state, saveState) => {
        const userCode = document.getElementById('sandbox-textarea-code').value;
        const consoleLogs = document.getElementById('sandbox-output-logs');
        if (!consoleLogs || !selectedProblem) return;

        consoleLogs.innerHTML = "Compiling and running test cases...\n";

        setTimeout(() => {
            try {
                // Compile and evaluate script code
                // Wrap code inside a self-invoking function scope to fetch variables safely
                const executionScript = `
                    ${userCode}
                    return {
                        run: function(inputStr) {
                            // Convert testcase string representation to live variables
                            const testData = eval(inputStr);
                            if (typeof twoSum !== 'undefined' && "${selectedProblem.id}" === "dsa-1") {
                                return twoSum(testData[0], testData[1]);
                            } else if (typeof reverseString !== 'undefined' && "${selectedProblem.id}" === "dsa-2") {
                                return reverseString(testData[0]);
                            } else if (typeof reverseList !== 'undefined' && "${selectedProblem.id}" === "dsa-3") {
                                return reverseList(testData[0]);
                            } else if (typeof fib !== 'undefined' && "${selectedProblem.id}" === "dsa-4") {
                                return fib(testData[0]);
                            } else if (typeof climbStairs !== 'undefined' && "${selectedProblem.id}" === "dsa-5") {
                                return climbStairs(testData[0]);
                            }
                            throw new Error("Target function wrapper signature not found in editor scope.");
                        }
                    };
                `;

                // Load wrapper scope
                const executor = new Function(executionScript)();
                
                let testResultsHTML = "";
                let allPassed = true;

                selectedProblem.testCases.forEach((tc, idx) => {
                    try {
                        const result = executor.run(tc.input);
                        const expected = eval(tc.expected);

                        const match = JSON.stringify(result) === JSON.stringify(expected);
                        
                        testResultsHTML += `<strong>Test Case ${idx + 1}:</strong>\n`;
                        testResultsHTML += `  Input:  ${tc.input}\n`;
                        testResultsHTML += `  Expected: ${tc.expected}\n`;
                        testResultsHTML += `  Got:      ${JSON.stringify(result)}\n`;
                        testResultsHTML += `  Result:   ${match ? '<span style="color:var(--success);">PASSED</span>' : '<span style="color:var(--danger);">FAILED</span>'}\n\n`;
                        
                        if (!match) allPassed = false;
                    } catch (e) {
                        allPassed = false;
                        testResultsHTML += `<strong>Test Case ${idx + 1} Error:</strong> ${e.message}\n\n`;
                    }
                });

                if (allPassed) {
                    testResultsHTML += `<span style="color:var(--success); font-weight:bold;">🎉 SUCCESS: All test cases passed! Checkbox updated.</span>`;
                    
                    // Mark as complete in state
                    if (!state.dsaProgress.includes(selectedProblem.id)) {
                        state.dsaProgress.push(selectedProblem.id);
                        saveState();
                        // Redraw topics list to sync percentages
                        renderTopicsList(state, saveState);
                    }
                } else {
                    testResultsHTML += `<span style="color:var(--danger); font-weight:bold;">❌ FAILED: Some test cases did not return expected values. Fix code logic.</span>`;
                }

                consoleLogs.innerHTML = testResultsHTML;
            } catch (compileErr) {
                consoleLogs.innerHTML = `<span style="color:var(--danger);">Compilation/Syntax Error:</span>\n${compileErr.message}`;
            }
        }, 600);
    };

    // Global Search Dispatcher
    const searchDSA = (query) => {
        // Simple helper alerting users of topic targets
    };

    return { render, searchDSA };
})();
