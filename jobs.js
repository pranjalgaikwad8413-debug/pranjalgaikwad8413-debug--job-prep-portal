// Jobs and Application Tracker Module - CareerUp
window.CareerUpJobs = (() => {
    let currentSearchQuery = "";
    let activeFilterType = "All";

    // Main render function for Job Listings Portal
    const renderPortal = (state, saveState) => {
        const jobsView = document.getElementById('jobs-view');
        if (!jobsView) return;

        // Fetch jobs from static database
        const jobsData = window.CareerUpData.jobs;

        // Header controls and Filter bar HTML
        jobsView.innerHTML = `
            <div style="margin-bottom: 24px;">
                <h1 style="font-size: 1.75rem; font-weight: 800; margin-bottom: 6px;">Explore Tech Openings</h1>
                <p style="color: var(--text-secondary); font-size: 0.9rem;">Find internships, associate, and senior developer roles suited to your preparation level.</p>
            </div>

            <!-- Job Filters -->
            <div class="filter-bar">
                <button class="btn btn-filter active" data-filter="All">All Jobs</button>
                <button class="btn btn-filter" data-filter="Onsite">Onsite</button>
                <button class="btn btn-filter" data-filter="Hybrid">Hybrid</button>
                <button class="btn btn-filter" data-filter="Remote">Remote</button>
                <button class="btn btn-filter" data-filter="Applied">Applied</button>
            </div>

            <!-- Jobs Display Grid -->
            <div class="jobs-grid" id="jobs-list-container">
                <!-- Injected dynamically -->
            </div>
        `;

        // Setup filter listeners
        const filterBtns = jobsView.querySelectorAll('.btn-filter');
        filterBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                filterBtns.forEach(b => b.classList.remove('active', 'btn-primary'));
                e.target.classList.add('active');
                activeFilterType = e.target.getAttribute('data-filter');
                filterAndRenderList(state, saveState);
            });
        });

        // Initial filtering
        filterAndRenderList(state, saveState);
    };

    // Filter jobs helper
    const filterAndRenderList = (state, saveState) => {
        const container = document.getElementById('jobs-list-container');
        if (!container) return;

        const jobsData = window.CareerUpData.jobs;
        
        let filteredJobs = jobsData.filter(job => {
            const matchesSearch = job.title.toLowerCase().includes(currentSearchQuery) || 
                                  job.company.toLowerCase().includes(currentSearchQuery) ||
                                  job.tags.some(t => t.toLowerCase().includes(currentSearchQuery));
            
            let matchesFilter = true;
            if (activeFilterType === "Applied") {
                matchesFilter = state.appliedJobs[job.id] !== undefined;
            } else if (activeFilterType !== "All") {
                matchesFilter = job.type === activeFilterType;
            }

            return matchesSearch && matchesFilter;
        });

        if (filteredJobs.length === 0) {
            container.innerHTML = `
                <div style="grid-column: 1/-1; text-align: center; padding: 48px; color: var(--text-muted);">
                    <svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="currentColor" stroke-width="1.5" style="margin-bottom: 12px;"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                    <p style="font-weight: 600; font-size: 1rem;">No jobs match your criteria.</p>
                </div>
            `;
            return;
        }

        container.innerHTML = filteredJobs.map(job => {
            const isApplied = state.appliedJobs[job.id] !== undefined;
            const appliedDate = isApplied ? state.appliedJobs[job.id].date : '';
            const statusLabel = isApplied ? `<span class="tag" style="background: rgba(16, 185, 129, 0.1); color: var(--success);">Applied on ${appliedDate}</span>` : '';

            return `
                <div class="glass-card job-card">
                    <div class="job-header">
                        <div>
                            <h3 class="job-title">${job.title}</h3>
                            <span class="company-name">${job.company}</span>
                        </div>
                        <div class="company-logo">${job.logo}</div>
                    </div>
                    <div class="job-tags">
                        <span class="tag" style="background: rgba(99, 102, 241, 0.1); color: var(--primary); font-weight: 700;">${job.type}</span>
                        ${job.tags.map(t => `<span class="tag">${t}</span>`).join('')}
                    </div>
                    <p class="job-description">${job.description}</p>
                    <p style="font-size: 0.75rem; color: var(--text-muted); margin-bottom: 16px;">
                        <strong>Requirements:</strong> ${job.requirements}
                    </p>
                    <div class="job-footer">
                        <span class="job-salary">${job.salary}</span>
                        ${isApplied 
                            ? `<button class="btn btn-secondary" disabled style="opacity: 0.75; cursor: not-allowed;">Applied</button>`
                            : `<button class="btn btn-primary btn-apply-trigger" data-job-id="${job.id}">Apply Now</button>`
                        }
                    </div>
                </div>
            `;
        }).join('');

        // Wire modal trigger buttons
        container.querySelectorAll('.btn-apply-trigger').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const jobId = e.target.getAttribute('data-job-id');
                openApplyModal(jobId, state, saveState);
            });
        });
    };

    // Global search bridge function
    const searchJobs = (query) => {
        currentSearchQuery = query;
        const state = window.CareerUpApp.state;
        const saveState = window.CareerUpApp.saveState;
        filterAndRenderList(state, saveState);
    };

    // Open Job Application Form Modal
    const openApplyModal = (jobId, state, saveState) => {
        const modal = document.getElementById('apply-modal');
        const form = document.getElementById('apply-job-form');
        const hiddenId = document.getElementById('apply-job-id');
        const titleEl = document.getElementById('apply-modal-title');
        
        const job = window.CareerUpData.jobs.find(j => j.id === jobId);
        if (!job) return;

        titleEl.textContent = `Apply for ${job.title} at ${job.company}`;
        hiddenId.value = jobId;
        
        // File selection elements
        const uploadZone = document.getElementById('resume-upload-zone');
        const fileInput = document.getElementById('apply-resume-file');
        const fileInfo = document.getElementById('selected-file-info');

        fileInfo.style.display = 'none';
        fileInfo.innerHTML = '';

        // Open input file dialog
        uploadZone.onclick = () => fileInput.click();
        
        fileInput.onchange = (e) => {
            if (e.target.files.length > 0) {
                fileInfo.style.display = 'block';
                fileInfo.innerHTML = `<span style="color: var(--success);">✓ Loaded:</span> ${e.target.files[0].name}`;
            }
        };

        modal.classList.add('active');

        // Close triggers
        document.getElementById('close-apply-modal').onclick = () => modal.classList.remove('active');
        
        form.onsubmit = (e) => {
            e.preventDefault();
            
            // Add job application to global state
            state.appliedJobs[jobId] = {
                status: 'Applied',
                date: new Date().toLocaleDateString()
            };
            saveState();

            modal.classList.remove('active');
            alert(`Application for ${job.title} at ${job.company} submitted successfully!`);
            
            // Reload views
            renderPortal(state, saveState);
        };
    };

    // Render Kanban Job Application Tracker Board
    const renderTracker = (state, saveState) => {
        const trackerView = document.getElementById('tracker-view');
        if (!trackerView) return;

        trackerView.innerHTML = `
            <div style="margin-bottom: 24px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px;">
                <div>
                    <h1 style="font-size: 1.75rem; font-weight: 800; margin-bottom: 6px;">Job Application Tracker</h1>
                    <p style="color: var(--text-secondary); font-size: 0.9rem;">Organize stages. Drag cards or use buttons to move application steps.</p>
                </div>
                <div class="badge-accent">Visual Pipeline</div>
            </div>

            <!-- Kanban Board Grid -->
            <div class="tracker-board">
                <!-- Column 1: Applied -->
                <div class="tracker-column" data-status="Applied">
                    <div class="column-header">
                        <span class="column-title">Applied</span>
                        <span class="column-count" id="count-applied">0</span>
                    </div>
                    <div class="tracker-cards-container" id="col-applied"></div>
                </div>

                <!-- Column 2: Coding Round -->
                <div class="tracker-column" data-status="Coding Round">
                    <div class="column-header">
                        <span class="column-title">Coding Round</span>
                        <span class="column-count" id="count-coding">0</span>
                    </div>
                    <div class="tracker-cards-container" id="col-coding"></div>
                </div>

                <!-- Column 3: Technical Interview -->
                <div class="tracker-column" data-status="Technical Interview">
                    <div class="column-header">
                        <span class="column-title">Technical Interview</span>
                        <span class="column-count" id="count-tech">0</span>
                    </div>
                    <div class="tracker-cards-container" id="col-tech"></div>
                </div>

                <!-- Column 4: Offer -->
                <div class="tracker-column" style="border-color: rgba(16, 185, 129, 0.2);" data-status="Offer">
                    <div class="column-header">
                        <span class="column-title" style="color: var(--success);">Offer</span>
                        <span class="column-count" style="background: rgba(16, 185, 129, 0.15); color: var(--success);" id="count-offer">0</span>
                    </div>
                    <div class="tracker-cards-container" id="col-offer"></div>
                </div>
            </div>
        `;

        const boardContainers = {
            'Applied': document.getElementById('col-applied'),
            'Coding Round': document.getElementById('col-coding'),
            'Technical Interview': document.getElementById('col-tech'),
            'Offer': document.getElementById('col-offer')
        };

        const counterEls = {
            'Applied': document.getElementById('count-applied'),
            'Coding Round': document.getElementById('count-coding'),
            'Technical Interview': document.getElementById('count-tech'),
            'Offer': document.getElementById('count-offer')
        };

        // Populate column panels
        let stageCounts = { 'Applied': 0, 'Coding Round': 0, 'Technical Interview': 0, 'Offer': 0 };

        Object.keys(state.appliedJobs).forEach(jobId => {
            const app = state.appliedJobs[jobId];
            const job = window.CareerUpData.jobs.find(j => j.id === jobId);
            if (!job) return;

            // Map status. If status is HR Interview/Rejected/etc, group it appropriately.
            let status = app.status || 'Applied';
            if (status === 'HR Interview') status = 'Technical Interview'; // simplified columns mapping
            if (status === 'Rejected') return; // Hide rejected from active dashboard board or label it

            const container = boardContainers[status];
            if (container) {
                stageCounts[status]++;
                
                const card = document.createElement('div');
                card.className = 'tracker-card';
                card.setAttribute('draggable', 'true');
                card.setAttribute('data-job-id', jobId);
                card.innerHTML = `
                    <div class="tracker-card-company">${job.company}</div>
                    <div class="tracker-card-role">${job.title}</div>
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 8px;">
                        <span style="font-size: 0.7rem; color: var(--text-muted);">Since ${app.date}</span>
                        <div style="display: flex; gap: 4px;">
                            <button class="btn-arrow-move move-left" data-job-id="${jobId}" style="border:none; background:none; cursor:pointer; color:var(--text-muted); font-weight:bold; font-size:0.9rem;" title="Move Stage Back">&larr;</button>
                            <button class="btn-arrow-move move-right" data-job-id="${jobId}" style="border:none; background:none; cursor:pointer; color:var(--primary); font-weight:bold; font-size:0.9rem;" title="Advance Stage">&rarr;</button>
                            <button class="btn-delete-app" data-job-id="${jobId}" style="border:none; background:none; cursor:pointer; color:var(--danger); margin-left:4px; font-weight:bold;" title="Remove Job">&times;</button>
                        </div>
                    </div>
                `;
                container.appendChild(card);
            }
        });

        // Set counts
        Object.keys(counterEls).forEach(stg => {
            counterEls[stg].textContent = stageCounts[stg];
        });

        // HTML5 Drag and Drop listeners
        Object.keys(boardContainers).forEach(status => {
            const container = boardContainers[status];
            const col = container.closest('.tracker-column');

            col.addEventListener('dragover', (e) => {
                e.preventDefault();
                col.style.background = 'rgba(99, 102, 241, 0.08)';
            });

            col.addEventListener('dragleave', () => {
                col.style.background = '';
            });

            col.addEventListener('drop', (e) => {
                e.preventDefault();
                col.style.background = '';
                const jobId = e.dataTransfer.getData('text/plain');
                if (state.appliedJobs[jobId]) {
                    state.appliedJobs[jobId].status = status;
                    saveState();
                    renderTracker(state, saveState);
                }
            });
        });

        // Drag start triggers on card
        trackerView.querySelectorAll('.tracker-card').forEach(card => {
            card.addEventListener('dragstart', (e) => {
                e.dataTransfer.setData('text/plain', e.target.getAttribute('data-job-id'));
                setTimeout(() => e.target.style.opacity = '0.4', 0);
            });

            card.addEventListener('dragend', (e) => {
                e.target.style.opacity = '';
            });
        });

        // Wire Button Click transitions for mobile users or fallback
        const stageOrdering = ['Applied', 'Coding Round', 'Technical Interview', 'Offer'];

        trackerView.querySelectorAll('.btn-arrow-move').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const jobId = e.target.getAttribute('data-job-id');
                const isRight = e.target.classList.contains('move-right');
                const currStatus = state.appliedJobs[jobId].status || 'Applied';
                const currentIndex = stageOrdering.indexOf(currStatus);

                if (isRight && currentIndex < stageOrdering.length - 1) {
                    state.appliedJobs[jobId].status = stageOrdering[currentIndex + 1];
                } else if (!isRight && currentIndex > 0) {
                    state.appliedJobs[jobId].status = stageOrdering[currentIndex - 1];
                }

                saveState();
                renderTracker(state, saveState);
            });
        });

        // Delete application trigger
        trackerView.querySelectorAll('.btn-delete-app').forEach(btn => {
            btn.addEventListener('click', (e) => {
                if (confirm("Are you sure you want to remove this job application?")) {
                    const jobId = e.target.getAttribute('data-job-id');
                    delete state.appliedJobs[jobId];
                    saveState();
                    renderTracker(state, saveState);
                }
            });
        });
    };

    return { renderPortal, renderTracker, searchJobs };
})();
