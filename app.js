// Tournament App - State Management and UI Logic

class TournamentApp {
    constructor() {
        this.tournamentData = null;
        this.allMatchups = [];
        this.currentMatchupIndex = 0;
        this.winners = [];
        this.state = 'welcome'; // welcome, matchup, results

        this.elements = {
            welcomeScreen: document.getElementById('welcome-screen'),
            matchupScreen: document.getElementById('matchup-screen'),
            resultsScreen: document.getElementById('results-screen'),
            startBtn: document.getElementById('start-btn'),
            backBtn: document.getElementById('back-btn'),
            resetBtn: document.getElementById('reset-btn'),
            restartBtn: document.getElementById('restart-btn'),
            progressFill: document.getElementById('progress-fill'),
            progressText: document.getElementById('progress-text'),
            bracketName: document.getElementById('bracket-name'),
            bracketTheme: document.getElementById('bracket-theme'),
            matchupName: document.getElementById('matchup-name'),
            competitors: document.getElementById('competitors'),
            winnerName: document.getElementById('winner-name'),
            winnerLocation: document.getElementById('winner-location'),
            winnerCategory: document.getElementById('winner-category'),
            winnerFeatures: document.getElementById('winner-features'),
            journeyPath: document.getElementById('journey-path')
        };

        this.init();
    }

    async init() {
        // Load tournament data
        await this.loadTournamentData();

        // Set up event listeners
        this.setupEventListeners();

        // Load saved state from localStorage if available
        this.loadState();
    }

    async loadTournamentData() {
        try {
            const response = await fetch('tournament-data.json');
            const data = await response.json();
            this.tournamentData = data.tournament;

            // Flatten all matchups into a single array
            this.allMatchups = [];
            this.tournamentData.brackets.forEach(bracket => {
                bracket.matchups.forEach(matchup => {
                    this.allMatchups.push({
                        ...matchup,
                        bracketName: bracket.name,
                        bracketTheme: bracket.theme
                    });
                });
            });
        } catch (error) {
            console.error('Error loading tournament data:', error);
            alert('Failed to load tournament data. Please refresh the page.');
        }
    }

    setupEventListeners() {
        this.elements.startBtn.addEventListener('click', () => this.startTournament());
        this.elements.backBtn.addEventListener('click', () => this.goBack());
        this.elements.resetBtn.addEventListener('click', () => this.resetTournament());
        this.elements.restartBtn.addEventListener('click', () => this.resetTournament());
    }

    startTournament() {
        this.currentMatchupIndex = 0;
        this.winners = [];
        this.saveState();
        this.showMatchup();
    }

    showScreen(screenName) {
        // Hide all screens
        Object.values(this.elements).forEach(el => {
            if (el && el.classList && el.classList.contains('screen')) {
                el.classList.remove('active');
            }
        });

        // Show requested screen
        switch (screenName) {
            case 'welcome':
                this.elements.welcomeScreen.classList.add('active');
                this.state = 'welcome';
                break;
            case 'matchup':
                this.elements.matchupScreen.classList.add('active');
                this.state = 'matchup';
                break;
            case 'results':
                this.elements.resultsScreen.classList.add('active');
                this.state = 'results';
                break;
        }
    }

    showMatchup() {
        if (this.currentMatchupIndex >= this.allMatchups.length) {
            this.showResults();
            return;
        }

        const matchup = this.allMatchups[this.currentMatchupIndex];

        // Update bracket info
        this.elements.bracketName.textContent = matchup.bracketName;
        this.elements.bracketTheme.textContent = matchup.bracketTheme;
        this.elements.matchupName.textContent = matchup.name;

        // Update progress
        const progress = ((this.currentMatchupIndex + 1) / this.allMatchups.length) * 100;
        this.elements.progressFill.style.width = `${progress}%`;
        this.elements.progressFill.setAttribute('aria-valuenow', progress);
        this.elements.progressText.textContent = `Matchup ${this.currentMatchupIndex + 1} of ${this.allMatchups.length}`;

        // Enable/disable back button
        this.elements.backBtn.disabled = this.currentMatchupIndex === 0;

        // Render competitors
        this.renderCompetitors(matchup.competitors, matchup.matchup_id);

        this.showScreen('matchup');
    }

    renderCompetitors(competitors, matchupId) {
        this.elements.competitors.innerHTML = '';

        competitors.forEach((competitor, index) => {
            // Skip placeholder/bye competitors
            if (competitor.category === 'Placeholder') {
                // Auto-select the other competitor
                const winner = competitors.find(c => c.category !== 'Placeholder');
                if (winner) {
                    setTimeout(() => this.selectWinner(winner, matchupId), 300);
                }
                return;
            }

            const card = document.createElement('article');
            card.className = 'competitor-card';
            card.setAttribute('role', 'button');
            card.setAttribute('tabindex', '0');
            card.setAttribute('aria-label', `Choose ${competitor.name}`);

            const header = document.createElement('div');
            header.className = 'competitor-header';

            const name = document.createElement('h3');
            name.className = 'competitor-name';
            name.textContent = competitor.name;

            const location = document.createElement('p');
            location.className = 'competitor-location';
            location.textContent = competitor.location || 'Location not specified';

            header.appendChild(name);
            header.appendChild(location);

            const categoryTag = document.createElement('div');
            categoryTag.className = 'category-tag';
            categoryTag.textContent = competitor.category;

            const featureList = document.createElement('ul');
            featureList.className = 'feature-list';
            competitor.key_features.forEach(feature => {
                const li = document.createElement('li');
                li.textContent = feature;
                featureList.appendChild(li);
            });

            const chooseBtn = document.createElement('button');
            chooseBtn.className = 'btn btn-large choose-btn';
            chooseBtn.textContent = `Choose ${competitor.name}`;
            chooseBtn.setAttribute('aria-label', `Choose ${competitor.name} as winner`);

            // Event listeners for selection
            const selectHandler = (e) => {
                e.preventDefault();
                this.selectWinner(competitor, matchupId);
            };

            chooseBtn.addEventListener('click', selectHandler);

            // Keyboard support for the card
            card.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    this.selectWinner(competitor, matchupId);
                }
            });

            card.appendChild(header);
            card.appendChild(categoryTag);
            card.appendChild(featureList);
            card.appendChild(chooseBtn);

            this.elements.competitors.appendChild(card);
        });
    }

    selectWinner(competitor, matchupId) {
        // Store the winner
        this.winners[this.currentMatchupIndex] = {
            matchupId: matchupId,
            matchupName: this.allMatchups[this.currentMatchupIndex].name,
            winner: competitor
        };

        // Save state
        this.saveState();

        // Move to next matchup
        this.currentMatchupIndex++;

        // Small delay for better UX
        setTimeout(() => {
            this.showMatchup();
        }, 200);
    }

    goBack() {
        if (this.currentMatchupIndex > 0) {
            this.currentMatchupIndex--;
            // Remove the last winner
            this.winners.pop();
            this.saveState();
            this.showMatchup();
        }
    }

    resetTournament() {
        if (this.state !== 'welcome') {
            const confirmed = confirm('Are you sure you want to reset the tournament? All progress will be lost.');
            if (!confirmed) return;
        }

        this.currentMatchupIndex = 0;
        this.winners = [];
        localStorage.removeItem('tournamentState');
        this.showScreen('welcome');
    }

    showResults() {
        if (this.winners.length === 0) {
            this.showScreen('welcome');
            return;
        }

        // Determine the overall winner (last choice made)
        const finalWinner = this.winners[this.winners.length - 1].winner;

        // Update winner card
        this.elements.winnerName.textContent = finalWinner.name;
        this.elements.winnerLocation.textContent = finalWinner.location || '';
        this.elements.winnerCategory.textContent = finalWinner.category;

        // Update winner features
        this.elements.winnerFeatures.innerHTML = '';
        finalWinner.key_features.forEach(feature => {
            const li = document.createElement('li');
            li.textContent = feature;
            this.elements.winnerFeatures.appendChild(li);
        });

        // Update journey path
        this.elements.journeyPath.innerHTML = '';
        this.winners.forEach((choice, index) => {
            const item = document.createElement('div');
            item.className = 'journey-item';

            const number = document.createElement('div');
            number.className = 'journey-number';
            number.textContent = index + 1;

            const matchup = document.createElement('div');
            matchup.className = 'journey-matchup';

            const matchupName = document.createElement('div');
            matchupName.className = 'journey-matchup-name';
            matchupName.textContent = choice.matchupName;

            const winner = document.createElement('div');
            winner.className = 'journey-winner';
            winner.textContent = choice.winner.name;

            matchup.appendChild(matchupName);
            matchup.appendChild(winner);

            item.appendChild(number);
            item.appendChild(matchup);

            this.elements.journeyPath.appendChild(item);
        });

        this.showScreen('results');

        // Clear saved state since tournament is complete
        localStorage.removeItem('tournamentState');
    }

    saveState() {
        const state = {
            currentMatchupIndex: this.currentMatchupIndex,
            winners: this.winners
        };
        localStorage.setItem('tournamentState', JSON.stringify(state));
    }

    loadState() {
        const savedState = localStorage.getItem('tournamentState');
        if (savedState) {
            try {
                const state = JSON.parse(savedState);

                // Ask user if they want to continue
                const confirmed = confirm('You have an unfinished tournament. Would you like to continue where you left off?');

                if (confirmed && state.currentMatchupIndex < this.allMatchups.length) {
                    this.currentMatchupIndex = state.currentMatchupIndex;
                    this.winners = state.winners || [];
                    this.showMatchup();
                } else {
                    localStorage.removeItem('tournamentState');
                }
            } catch (error) {
                console.error('Error loading saved state:', error);
                localStorage.removeItem('tournamentState');
            }
        }
    }
}

// Initialize the app when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        new TournamentApp();
    });
} else {
    new TournamentApp();
}
