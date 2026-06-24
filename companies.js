// Companies Hiring Guides Module - CareerUp
window.CareerUpCompanies = (() => {
    let selectedCompanyId = null;
    let currentSearchQuery = "";

    // Core render function
    const render = (state) => {
        const companiesView = document.getElementById('companies-view');
        if (!companiesView) return;

        if (selectedCompanyId) {
            renderCompanyDetail(companiesView, state);
        } else {
            renderCompanyList(companiesView, state);
        }
    };

    // Render grid of companies cards
    const renderCompanyList = (container, state) => {
        const companies = window.CareerUpData.companies;

        const filteredCompanies = companies.filter(c => 
            c.name.toLowerCase().includes(currentSearchQuery) || 
            c.syllabus.some(s => s.toLowerCase().includes(currentSearchQuery))
        );

        container.innerHTML = `
            <div style="margin-bottom: 24px;">
                <h1 style="font-size: 1.75rem; font-weight: 800; margin-bottom: 6px;">Company Hiring Guides</h1>
                <p style="color: var(--text-secondary); font-size: 0.9rem;">Deep dive into test configurations, specific syllabi, and coding standards for top recruiters.</p>
            </div>

            <!-- Companies grid layout -->
            <div class="companies-grid" id="companies-list-grid">
                ${filteredCompanies.map(c => `
                    <div class="glass-card company-guide-card" data-comp-id="${c.id}">
                        <div style="display:flex; align-items:center; gap:16px; margin-bottom:16px;">
                            <div class="company-logo" style="width:50px; height:50px; font-size:1.4rem;">${c.logo}</div>
                            <div>
                                <h3 style="font-size:1.1rem; font-weight:800;">${c.name}</h3>
                                <span style="font-size:0.75rem; color:var(--primary); font-weight:700;">Hiring Pattern Available</span>
                            </div>
                        </div>
                        <p style="font-size:0.8rem; color:var(--text-secondary); line-height:1.5; margin-bottom:16px;">
                            Covers rounds: ${c.examPattern.map(ep => ep.round.split(':')[0]).join(', ')}.
                        </p>
                        <button class="btn btn-secondary w-full" style="font-size:0.8rem; padding:8px 12px;">View Recruitment Details</button>
                    </div>
                `).join('')}
            </div>
        `;

        // Wire click triggers on cards
        container.querySelectorAll('.company-guide-card').forEach(card => {
            card.addEventListener('click', (e) => {
                selectedCompanyId = e.currentTarget.getAttribute('data-comp-id');
                render(state);
            });
        });
    };

    // Render detailed split guide view for a selected company
    const renderCompanyDetail = (container, state) => {
        const companies = window.CareerUpData.companies;
        const comp = companies.find(c => c.id === selectedCompanyId);
        if (!comp) {
            selectedCompanyId = null;
            render(state);
            return;
        }

        container.innerHTML = `
            <!-- Navigation back -->
            <button class="btn btn-secondary" id="btn-back-companies" style="margin-bottom:20px; padding:6px 12px; font-size:0.8rem;">
                &larr; Back to Companies
            </button>

            <!-- Company Detail Shell Header -->
            <div class="glass-card" style="margin-bottom: 24px; background: linear-gradient(135deg, rgba(99, 102, 241, 0.05), rgba(168, 85, 247, 0.03));">
                <div class="company-header-main">
                    <div class="company-logo" style="width:64px; height:64px; font-size:1.8rem; background: var(--bg-hover);">${comp.logo}</div>
                    <div>
                        <h2 style="font-size:1.6rem; font-weight:800; margin-bottom:4px;">${comp.name} Recruitment Guide</h2>
                        <span style="font-size:0.8rem; color:var(--text-secondary);">Latest 2026 Hiring Model</span>
                    </div>
                </div>
            </div>

            <!-- Detail Grid Layout -->
            <div class="company-details-layout">
                <!-- Left panel: Pattern & Eligibility -->
                <div class="company-details-sidebar">
                    <div class="glass-card">
                        <h3 style="font-size:1rem; font-weight:700; margin-bottom:12px; color:var(--primary);">Academic Eligibility</h3>
                        <p style="font-size:0.85rem; color:var(--text-secondary); line-height:1.6;">${comp.eligibility}</p>
                    </div>

                    <div class="glass-card" style="margin-top:20px;">
                        <h3 style="font-size:1rem; font-weight:700; margin-bottom:12px; color:var(--secondary);">Exam Pattern & Rounds</h3>
                        <div style="display:flex; flex-direction:column; gap:12px;">
                            ${comp.examPattern.map(ep => `
                                <div style="padding:10px; background:var(--bg-primary); border-radius:8px; border:1.5px solid var(--border);">
                                    <strong style="display:block; font-size:0.8rem; color:var(--text-primary); margin-bottom:4px;">${ep.round}</strong>
                                    <span style="font-size:0.75rem; color:var(--text-muted);">${ep.duration}</span>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>

                <!-- Right panel: Syllabus & Workflow -->
                <div style="display:flex; flex-direction:column; gap:20px;">
                    <!-- Syllabus -->
                    <div class="glass-card">
                        <h3 style="font-size:1.1rem; font-weight:800; margin-bottom:16px; display:flex; align-items:center; gap:8px;">
                            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>
                            Exam Syllabus Highlights
                        </h3>
                        <ul style="padding-left:20px; font-size:0.85rem; color:var(--text-secondary); display:flex; flex-direction:column; gap:10px; line-height:1.6;">
                            ${comp.syllabus.map(s => `<li>${s}</li>`).join('')}
                        </ul>
                        
                        <!-- Internal links to prep tools -->
                        <div style="margin-top:24px; padding-top:16px; border-top:1px solid var(--border); display:flex; gap:12px; flex-wrap:wrap;">
                            <span style="font-size:0.8rem; font-weight:700; display:block; width:100%; margin-bottom:4px; color:var(--text-muted);">Quick Prep Links:</span>
                            <a href="#dsa" class="btn btn-outline" style="padding:6px 12px; font-size:0.75rem; text-decoration:none;">Practice DSA Problems</a>
                            <a href="#prep" class="btn btn-outline" style="padding:6px 12px; font-size:0.75rem; text-decoration:none;">Review Study Notes</a>
                        </div>
                    </div>

                    <!-- Workflow Stage Tracker -->
                    <div class="glass-card">
                        <h3 style="font-size:1.1rem; font-weight:800; margin-bottom:16px; display:flex; align-items:center; gap:8px;">
                            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 11.08 12 14.01 9 11.01"></polyline><path d="M22 4L12 14.01 9 11.01"></path><circle cx="12" cy="12" r="10"></circle></svg>
                            Selection Stages Workflow
                        </h3>
                        <div style="display:flex; flex-direction:column; gap:10px;">
                            ${comp.process.map(step => `
                                <div style="font-size:0.85rem; color:var(--text-secondary); display:flex; align-items:center; gap:10px;">
                                    <span style="width:8px; height:8px; border-radius:50%; background:var(--primary); display:inline-block;"></span>
                                    <span>${step}</span>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            </div>
        `;

        // Wire Back button
        document.getElementById('btn-back-companies').onclick = () => {
            selectedCompanyId = null;
            render(state);
        };
    };

    // Global Search Dispatcher
    const searchCompanies = (query) => {
        currentSearchQuery = query;
        const state = window.CareerUpApp.state;
        const companiesView = document.getElementById('companies-view');
        if (companiesView && !selectedCompanyId) {
            renderCompanyList(companiesView, state);
        }
    };

    return { render, searchCompanies };
})();
