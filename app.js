// Main App Controller & Global State Coordinator
document.addEventListener('DOMContentLoaded', () => {
    // Initialize State from LocalStorage or Defaults
    const appState = {
        theme: localStorage.getItem('careerup_theme') || 'dark',
        appliedJobs: JSON.parse(localStorage.getItem('careerup_applied_jobs')) || {},
        dsaProgress: JSON.parse(localStorage.getItem('careerup_dsa_progress')) || [],
        quizHistory: JSON.parse(localStorage.getItem('careerup_quiz_history')) || [],
        resumeScore: parseInt(localStorage.getItem('careerup_resume_score')) || 0,
        resumeTips: JSON.parse(localStorage.getItem('careerup_resume_tips')) || [],
        currentView: 'dashboard'
    };

    // Save helpers
    const saveState = () => {
        localStorage.setItem('careerup_applied_jobs', JSON.stringify(appState.appliedJobs));
        localStorage.setItem('careerup_dsa_progress', JSON.stringify(appState.dsaProgress));
        localStorage.setItem('careerup_quiz_history', JSON.stringify(appState.quizHistory));
        localStorage.setItem('careerup_resume_score', appState.resumeScore);
        localStorage.setItem('careerup_resume_tips', JSON.stringify(appState.resumeTips));
    };

    // Theme Toggle Controller
    const htmlEl = document.documentElement;
    const themeToggleBtn = document.getElementById('theme-toggle');
    const darkIcon = themeToggleBtn.querySelector('.theme-icon-dark');
    const lightIcon = themeToggleBtn.querySelector('.theme-icon-light');

    const applyTheme = (theme) => {
        htmlEl.setAttribute('data-theme', theme);
        if (theme === 'dark') {
            darkIcon.style.display = 'block';
            lightIcon.style.display = 'none';
        } else {
            darkIcon.style.display = 'none';
            lightIcon.style.display = 'block';
        }
        localStorage.setItem('careerup_theme', theme);
        appState.theme = theme;
    };

    // Apply initial theme
    applyTheme(appState.theme);

    themeToggleBtn.addEventListener('click', () => {
        const nextTheme = appState.theme === 'dark' ? 'light' : 'dark';
        applyTheme(nextTheme);
    });

    // SPA Router Setup
    const routes = {
        'dashboard': () => window.CareerUpDashboard.render(appState),
        'jobs': () => window.CareerUpJobs.renderPortal(appState, saveState),
        'tracker': () => window.CareerUpJobs.renderTracker(appState, saveState),
        'prep': () => window.CareerUpPrep.render(appState, saveState),
        'dsa': () => window.CareerUpDSA.render(appState, saveState),
        'companies': () => window.CareerUpCompanies.render(appState)
    };

    const handleRouting = () => {
        let hash = window.location.hash.substring(1);
        if (!hash || !routes[hash]) {
            hash = 'dashboard';
        }

        appState.currentView = hash;

        // Update Active Nav Link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${hash}`) {
                link.classList.add('active');
            }
        });

        // Toggle Active View Sections
        document.querySelectorAll('.view-section').forEach(section => {
            section.classList.remove('active');
        });
        
        const targetView = document.getElementById(`${hash}-view`);
        if (targetView) {
            targetView.classList.add('active');
        }

        // Render appropriate view content
        if (routes[hash]) {
            routes[hash]();
        }

        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    // Global Search Handling
    const globalSearchInput = document.getElementById('global-search');
    globalSearchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        
        // Distribute search queries based on active module view
        if (appState.currentView === 'jobs') {
            window.CareerUpJobs.searchJobs(query);
        } else if (appState.currentView === 'companies') {
            window.CareerUpCompanies.searchCompanies(query);
        } else if (appState.currentView === 'dsa') {
            window.CareerUpDSA.searchDSA(query);
        } else if (appState.currentView === 'prep') {
            window.CareerUpPrep.searchPrep(query);
        }
    });

    // Reset global search on view transition
    window.addEventListener('hashchange', () => {
        globalSearchInput.value = '';
        handleRouting();
    });

    // Make state actions globally available for modules
    window.CareerUpApp = {
        state: appState,
        saveState,
        refreshView: () => {
            if (routes[appState.currentView]) {
                routes[appState.currentView]();
            }
        }
    };

    // Load initial routing
    handleRouting();
});
