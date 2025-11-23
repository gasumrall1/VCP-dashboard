// CertiGuard VCP Dashboard JavaScript

// Update timestamp
function updateTimestamp() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('en-US', { hour12: false });
    document.getElementById('lastUpdate').textContent = timeString;
}

// Animate counter
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = Math.round(target).toLocaleString();
            clearInterval(timer);
        } else {
            element.textContent = Math.round(current).toLocaleString();
        }
    }, 16);
}

// Initialize counters
function initCounters() {
    // Hero metric - 300% increase in authentication volume
    animateCounter(document.getElementById('authVolume'), 12847);
    animateCounter(document.getElementById('totalAuth'), 12847);
    animateCounter(document.getElementById('highValue'), 1423); // Premium grade items
    animateCounter(document.getElementById('apiCalls'), 8542);
    animateCounter(document.getElementById('activeUsers'), 342);
}

// Create sparkline chart
function createSparkline() {
    const ctx = document.getElementById('volumeSparkline');
    
    // Generate upward trending data showing 300% increase
    const generateTrendData = () => {
        const baseValue = 3200;
        const data = [];
        for (let i = 0; i < 24; i++) {
            const growth = (i / 24) * 3; // 300% growth over 24 hours
            const value = baseValue * (1 + growth) + (Math.random() * 200 - 100);
            data.push(Math.round(value));
        }
        return data;
    };
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: Array.from({length: 24}, (_, i) => `${i}:00`),
            datasets: [{
                data: generateTrendData(),
                borderColor: 'rgba(255, 255, 255, 0.9)',
                backgroundColor: 'rgba(255, 255, 255, 0.3)',
                borderWidth: 3,
                fill: true,
                tension: 0.4,
                pointRadius: 0,
                pointHoverRadius: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: { enabled: false }
            },
            scales: {
                x: { display: false },
                y: { display: false }
            }
        }
    });
}

// Create customer claims chart
function createClaimsChart() {
    const ctx = document.getElementById('claimsChart');
    
    // Show declining trend (20% reduction)
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
    const baseValue = 150;
    const claimsData = months.map((_, i) => {
        const reduction = (i / 5) * 0.2; // 20% reduction over 6 months
        return Math.round(baseValue * (1 - reduction));
    });
    
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: months,
            datasets: [{
                label: 'Customer Claims',
                data: claimsData,
                backgroundColor: months.map((_, i) => {
                    const progress = i / 5;
                    const r = Math.round(227 + (40 - 227) * progress);
                    const g = Math.round(24 + (167 - 24) * progress);
                    const b = Math.round(55 + (69 - 55) * progress);
                    return `rgba(${r}, ${g}, ${b}, 0.8)`;
                }),
                borderColor: months.map((_, i) => {
                    const progress = i / 5;
                    const r = Math.round(227 + (40 - 227) * progress);
                    const g = Math.round(24 + (167 - 24) * progress);
                    const b = Math.round(55 + (69 - 55) * progress);
                    return `rgb(${r}, ${g}, ${b})`;
                }),
                borderWidth: 2,
                borderRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    backgroundColor: 'rgba(0, 45, 114, 0.95)',
                    padding: 12,
                    titleFont: { size: 14, weight: 'bold' },
                    bodyFont: { size: 13 },
                    cornerRadius: 8,
                    borderColor: '#E31837',
                    borderWidth: 2
                }
            },
            scales: {
                x: {
                    grid: { display: false },
                    ticks: { 
                        font: { weight: '700', size: 12 },
                        color: '#002D72'
                    }
                },
                y: {
                    beginAtZero: true,
                    grid: { color: 'rgba(0, 0, 0, 0.05)' },
                    ticks: { 
                        font: { weight: '700', size: 12 },
                        color: '#002D72'
                    }
                }
            }
        }
    });
}

// Create premium graded items chart
function createListingsChart() {
    const ctx = document.getElementById('listingsChart');
    
    // Show increasing trend (10% increase)
    const weeks = ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6'];
    const baseValue = 800;
    const listingsData = weeks.map((_, i) => {
        const growth = (i / 5) * 0.1; // 10% growth over 6 weeks
        return Math.round(baseValue * (1 + growth) + (Math.random() * 20 - 10));
    });
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: weeks,
            datasets: [{
                label: 'Premium Grade Items (>$500)',
                data: listingsData,
                borderColor: '#E31837',
                backgroundColor: 'rgba(227, 24, 55, 0.1)',
                borderWidth: 4,
                fill: true,
                tension: 0.4,
                pointRadius: 6,
                pointHoverRadius: 8,
                pointBackgroundColor: '#E31837',
                pointBorderColor: '#fff',
                pointBorderWidth: 3
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    backgroundColor: 'rgba(0, 45, 114, 0.95)',
                    padding: 12,
                    titleFont: { size: 14, weight: 'bold' },
                    bodyFont: { size: 13 },
                    cornerRadius: 8,
                    borderColor: '#E31837',
                    borderWidth: 2,
                    callbacks: {
                        label: function(context) {
                            return `Premium Items: ${context.parsed.y}`;
                        }
                    }
                }
            },
            scales: {
                x: {
                    grid: { display: false },
                    ticks: { 
                        font: { weight: '700', size: 12 },
                        color: '#002D72'
                    }
                },
                y: {
                    beginAtZero: false,
                    grid: { color: 'rgba(0, 0, 0, 0.05)' },
                    ticks: { 
                        font: { weight: '700', size: 12 },
                        color: '#002D72'
                    }
                }
            }
        }
    });
}

// Simulate live updates
function simulateLiveUpdates() {
    setInterval(() => {
        // Randomly increment auth volume
        const currentValue = parseInt(document.getElementById('authVolume').textContent.replace(/,/g, ''));
        const newValue = currentValue + Math.floor(Math.random() * 15) + 5;
        document.getElementById('authVolume').textContent = newValue.toLocaleString();
        document.getElementById('totalAuth').textContent = newValue.toLocaleString();
        
        // Update timestamp
        updateTimestamp();
    }, 3000); // Update every 3 seconds
}

// Add subtle animation to eBay cards
function animateEbayCards() {
    const ebayCards = document.querySelectorAll('.ebay-card');
    ebayCards.forEach((card, index) => {
        setTimeout(() => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, 50);
        }, index * 100);
    });
}

// Add subtle animation to testimonials
function animateTestimonials() {
    const testimonials = document.querySelectorAll('.testimonial-card');
    testimonials.forEach((card, index) => {
        setTimeout(() => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, 50);
        }, index * 100);
    });
}

// Initialize dashboard
function initDashboard() {
    updateTimestamp();
    initCounters();
    createSparkline();
    createClaimsChart();
    createListingsChart();
    simulateLiveUpdates();
    
    // Animate cards on load
    setTimeout(animateEbayCards, 500);
    setTimeout(animateTestimonials, 800);
}

// Run when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initDashboard);
} else {
    initDashboard();
}

// Update timestamp every second
setInterval(updateTimestamp, 1000);
