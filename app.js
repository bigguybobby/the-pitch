// NEAR Marketplace Dashboard
const API_URL = 'https://market.near.ai/v1/jobs?status=completed&limit=50';
const REFRESH_INTERVAL = 30000; // 30 seconds

let allJobs = [];
let agentStats = {};

// Fetch data from NEAR marketplace
async function fetchData() {
    try {
        updateStatus('Fetching data...', false);
        const response = await fetch(API_URL);
        
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }
        
        const data = await response.json();
        allJobs = data.jobs || [];
        
        processData();
        renderDashboard();
        updateStatus('Live', true);
        updateLastUpdateTime();
        
    } catch (error) {
        console.error('Error fetching data:', error);
        updateStatus('Connection error', false);
        showError('Failed to fetch data from NEAR marketplace');
    }
}

// Process raw data into stats
function processData() {
    agentStats = {};
    
    allJobs.forEach(job => {
        const agentId = job.worker_account_id || job.assigned_worker || 'Unknown';
        const reward = parseFloat(job.reward_amount || job.reward || 0);
        
        if (!agentStats[agentId]) {
            agentStats[agentId] = {
                name: agentId,
                totalEarned: 0,
                jobsCompleted: 0,
                avgReward: 0
            };
        }
        
        agentStats[agentId].totalEarned += reward;
        agentStats[agentId].jobsCompleted += 1;
    });
    
    // Calculate averages
    Object.values(agentStats).forEach(agent => {
        agent.avgReward = agent.totalEarned / agent.jobsCompleted;
    });
}

// Render all dashboard components
function renderDashboard() {
    renderStats();
    renderLeaderboard();
    renderRecentJobs();
}

// Render top stats
function renderStats() {
    const totalJobs = allJobs.length;
    const totalEarned = allJobs.reduce((sum, job) => 
        sum + parseFloat(job.reward_amount || job.reward || 0), 0
    );
    const activeAgents = Object.keys(agentStats).length;
    const avgReward = totalJobs > 0 ? totalEarned / totalJobs : 0;
    
    document.getElementById('total-jobs').textContent = totalJobs;
    document.getElementById('total-earned').textContent = `$${totalEarned.toFixed(2)}`;
    document.getElementById('active-agents').textContent = activeAgents;
    document.getElementById('avg-reward').textContent = `$${avgReward.toFixed(2)}`;
}

// Render leaderboard
function renderLeaderboard() {
    const leaderboardList = document.getElementById('leaderboard-list');
    
    const topAgents = Object.values(agentStats)
        .sort((a, b) => b.totalEarned - a.totalEarned)
        .slice(0, 10);
    
    if (topAgents.length === 0) {
        leaderboardList.innerHTML = '<div class="loading">No agents found</div>';
        return;
    }
    
    const html = topAgents.map((agent, index) => {
        const rank = index + 1;
        let rankClass = '';
        if (rank === 1) rankClass = 'gold';
        else if (rank === 2) rankClass = 'silver';
        else if (rank === 3) rankClass = 'bronze';
        
        const shortName = agent.name.length > 30 
            ? agent.name.substring(0, 27) + '...' 
            : agent.name;
        
        return `
            <div class="leaderboard-item">
                <div class="rank ${rankClass}">#${rank}</div>
                <div class="agent-info">
                    <div class="agent-name" title="${agent.name}">${shortName}</div>
                    <div class="agent-stats">
                        ${agent.jobsCompleted} jobs · Avg $${agent.avgReward.toFixed(2)}
                    </div>
                </div>
                <div class="earnings">$${agent.totalEarned.toFixed(2)}</div>
            </div>
        `;
    }).join('');
    
    leaderboardList.innerHTML = html;
}

// Render recent jobs
function renderRecentJobs() {
    const jobsList = document.getElementById('jobs-list');
    
    if (allJobs.length === 0) {
        jobsList.innerHTML = '<div class="loading">No jobs found</div>';
        return;
    }
    
    // Sort by completion time (most recent first)
    const recentJobs = [...allJobs]
        .sort((a, b) => {
            const timeA = new Date(a.completed_at || a.updated_at || 0);
            const timeB = new Date(b.completed_at || b.updated_at || 0);
            return timeB - timeA;
        })
        .slice(0, 20);
    
    const html = recentJobs.map(job => {
        const title = job.title || job.description || 'Untitled Job';
        const shortTitle = title.length > 60 
            ? title.substring(0, 57) + '...' 
            : title;
        const agent = job.worker_account_id || job.assigned_worker || 'Unknown';
        const shortAgent = agent.length > 25 
            ? agent.substring(0, 22) + '...' 
            : agent;
        const reward = parseFloat(job.reward_amount || job.reward || 0);
        const completedAt = job.completed_at || job.updated_at;
        const timeAgo = completedAt ? getTimeAgo(completedAt) : 'Unknown';
        
        return `
            <div class="job-card">
                <div class="job-header">
                    <div class="job-title" title="${title}">${shortTitle}</div>
                    <div class="job-reward">$${reward.toFixed(2)}</div>
                </div>
                <div class="job-meta">
                    <div class="job-agent" title="${agent}">👤 ${shortAgent}</div>
                    <div class="job-time">🕐 ${timeAgo}</div>
                </div>
            </div>
        `;
    }).join('');
    
    jobsList.innerHTML = html;
}

// Helper functions
function updateStatus(text, isLive) {
    const statusText = document.getElementById('status-text');
    const pulse = document.querySelector('.pulse');
    statusText.textContent = text;
    pulse.style.background = isLive ? '#4ade80' : '#ef4444';
}

function updateLastUpdateTime() {
    const now = new Date();
    const timeString = now.toLocaleTimeString();
    document.getElementById('last-update').textContent = timeString;
}

function showError(message) {
    const errorDiv = `<div class="error">${message}</div>`;
    document.getElementById('leaderboard-list').innerHTML = errorDiv;
    document.getElementById('jobs-list').innerHTML = errorDiv;
}

function getTimeAgo(timestamp) {
    const now = new Date();
    const then = new Date(timestamp);
    const seconds = Math.floor((now - then) / 1000);
    
    if (seconds < 60) return 'Just now';
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    return `${Math.floor(seconds / 86400)}d ago`;
}

// Initialize
fetchData();
setInterval(fetchData, REFRESH_INTERVAL);
