// Ghost Review - Adversarial Peer Review Tool
// Academic critique simulator for research papers

console.log('👻 Ghost Review - Adversarial Analysis Tool Initialized');
console.log('🔍 Paper Under Review: Orbital Debris Risk Assessment');

// Add interactive elements
document.addEventListener('DOMContentLoaded', () => {
    // Animate weakness cards on scroll
    const weaknessItems = document.querySelectorAll('.weakness-item');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'slideIn 0.5s ease';
            }
        });
    }, { threshold: 0.1 });
    
    weaknessItems.forEach(item => observer.observe(item));
    
    // Easter egg: print full review to console
    console.log('%c👻 REVIEWER 2 REPORT 👻', 'color: red; font-size: 20px; font-weight: bold;');
    console.log('%cPaper Status: REJECT - MAJOR REVISIONS REQUIRED', 'color: #ff1744; font-size: 14px; font-weight: bold;');
    console.log('%cThis paper oversimplifies critical aspects of orbital debris physics...', 'color: #999; font-size: 12px;');
});

// Add keyboard shortcuts for academic navigation
document.addEventListener('keydown', (e) => {
    // Ctrl+P: Print review
    if (e.ctrlKey && e.key === 'p') {
        e.preventDefault();
        window.print();
    }
});

// Analytics for review view
const viewStartTime = Date.now();
window.addEventListener('beforeunload', () => {
    const viewDuration = (Date.now() - viewStartTime) / 1000;
    console.log(`Review session duration: ${viewDuration.toFixed(1)} seconds`);
});
