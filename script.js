class ClarityAIPlatform {
    constructor() {
        this.currentUser = null;
        this.activeTab = 'dashboard';
        this.meetings = this.loadMeetings();
        this.notes = this.loadNotes();
        this.actionItems = this.loadActionItems();
        
        this.initializeApp();
    }

    initializeApp() {
        this.checkAuthStatus();
        this.bindEvents();
        this.updateUI();
    }

    // Authentication
    checkAuthStatus() {
        const user = localStorage.getItem('clarityai_user');
        if (user) {
            this.currentUser = JSON.parse(user);
            this.showMainApp();
        } else {
            this.showLoginScreen();
        }
    }

    showLoginScreen() {
        document.getElementById('loginScreen').style.display = 'flex';
        document.getElementById('mainApp').style.display = 'none';
    }

    showMainApp() {
        document.getElementById('loginScreen').style.display = 'none';
        document.getElementById('mainApp').style.display = 'flex';
        
        // Show/hide navigation and content based on user type
        this.setupUserInterface();
        
        this.updateUserInfo();
        this.loadDashboardData();
    }

    setupUserInterface() {
        const practitionerNav = document.getElementById('practitionerNav');
        const individualNav = document.getElementById('individualNav');
        const practitionerContent = document.getElementById('practitionerContent');
        const individualContent = document.getElementById('individualContent');
        
        if (this.currentUser.userType === 'individual') {
            // Show individual interface
            if (practitionerNav) practitionerNav.style.display = 'none';
            if (individualNav) individualNav.style.display = 'flex';
            if (practitionerContent) practitionerContent.style.display = 'none';
            if (individualContent) individualContent.style.display = 'block';
            
            // Load individual-specific data
            this.loadIndividualData();
        } else {
            // Show practitioner interface
            if (practitionerNav) practitionerNav.style.display = 'flex';
            if (individualNav) individualNav.style.display = 'none';
            if (practitionerContent) practitionerContent.style.display = 'block';
            if (individualContent) individualContent.style.display = 'none';
        }
    }

    loadIndividualData() {
        // Load individual-specific health data
        this.loadHealthOverview();
        this.loadHealthRecords();
        this.loadDoctorVisits();
        this.loadHealthPlan();
        this.loadProgressData();
    }

    loadHealthOverview() {
        // Load health metrics and score
        console.log('Loading health overview for individual');
    }

    loadHealthRecords() {
        // Load medical records, test results
        console.log('Loading health records for individual');
    }

    loadDoctorVisits() {
        // Load visit history and doctor notes
        console.log('Loading doctor visits for individual');
    }

    loadHealthPlan() {
        // Load personalized health plan
        console.log('Loading health plan for individual');
    }

    loadProgressData() {
        // Load progress tracking data
        console.log('Loading progress data for individual');
    }

    login(email, password, userType) {
        // Demo authentication - accept any email/password
        const user = {
            id: Date.now(),
            email: email,
            name: this.extractNameFromEmail(email),
            userType: userType,
            role: userType === 'practitioner' ? 'Healthcare Provider' : 'Individual',
            avatar: null
        };

        this.currentUser = user;
        localStorage.setItem('clarityai_user', JSON.stringify(user));
        this.showMainApp();
        this.showNotification('Welcome back, ' + user.name + '!', 'success');
    }

    logout() {
        localStorage.removeItem('clarityai_user');
        this.currentUser = null;
        this.showLoginScreen();
        this.showNotification('You have been logged out', 'info');
    }

    extractNameFromEmail(email) {
        const parts = email.split('@')[0].split('.');
        if (parts.length >= 2) {
            return parts.map(part => part.charAt(0).toUpperCase() + part.slice(1)).join(' ');
        }
        return email.split('@')[0];
    }

    updateUserInfo() {
        if (this.currentUser) {
            const userName = document.getElementById('userName');
            const userGreeting = document.getElementById('userGreeting');
            
            if (userName) userName.textContent = this.currentUser.name;
            if (userGreeting) userGreeting.textContent = this.currentUser.name;
        }
    }

    // Tab Management
    switchTab(tabName) {
        // Update active tab
        this.activeTab = tabName;
        
        // Handle different navigation based on user type
        if (this.currentUser.userType === 'individual') {
            // Update individual nav tabs
            document.querySelectorAll('#individualNav .nav-tab').forEach(tab => {
                tab.classList.remove('active');
                if (tab.dataset.tab === tabName) {
                    tab.classList.add('active');
                }
            });
        } else {
            // Update practitioner nav tabs
            document.querySelectorAll('#practitionerNav .nav-tab').forEach(tab => {
                tab.classList.remove('active');
                if (tab.dataset.tab === tabName) {
                    tab.classList.add('active');
                }
            });
        }

        // Update content
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
        });
        
        const activeContent = document.getElementById(tabName);
        if (activeContent) {
            activeContent.classList.add('active');
        }

        // Load tab-specific data
        this.loadTabData(tabName);
    }

    loadTabData(tabName) {
        if (this.currentUser.userType === 'individual') {
            // Handle individual tabs
            switch(tabName) {
                case 'clinical-measures':
                    this.loadClinicalMeasures();
                    break;
                case 'medical-imaging':
                    this.loadMedicalImaging();
                    break;
                case 'clinical-encounters':
                    this.loadClinicalEncounters();
                    break;
                case 'treatment-plans':
                    this.loadTreatmentPlans();
                    break;
                case 'clinical-trends':
                    this.loadClinicalTrends();
                    break;
            }
        } else {
            // Handle practitioner tabs
            switch(tabName) {
                case 'dashboard':
                    this.loadDashboardData();
                    break;
                case 'meetings':
                    this.loadMeetingsData();
                    break;
                case 'notes':
                    this.loadNotesData();
                    break;
                case 'action-items':
                    this.loadActionItemsData();
                    break;
            }
        }
    }

    loadClinicalMeasures() {
        // Load vital signs and laboratory values
        console.log('Loading clinical measures for individual');
    }

    loadMedicalImaging() {
        // Load imaging studies and reports
        console.log('Loading medical imaging for individual');
    }

    loadClinicalEncounters() {
        // Load clinical encounters and visits
        console.log('Loading clinical encounters for individual');
    }

    loadTreatmentPlans() {
        // Load treatment protocols and medications
        console.log('Loading treatment plans for individual');
    }

    loadClinicalTrends() {
        // Load longitudinal clinical data
        console.log('Loading clinical trends for individual');
    }

    // Dashboard
    loadDashboardData() {
        // Update stats
        this.updateDashboardStats();
        this.updateRecentActivity();
    }

    updateDashboardStats() {
        const stats = {
            meetingsToday: this.getMeetingsToday(),
            totalDuration: this.getTotalDurationToday(),
            pendingNotes: this.getPendingNotesCount(),
            actionItems: this.getActionItemsCount()
        };

        // Update stat cards (in a real app, this would update the DOM)
        console.log('Dashboard stats:', stats);
    }

    getMeetingsToday() {
        const today = new Date().toDateString();
        return this.meetings.filter(meeting => 
            new Date(meeting.date).toDateString() === today
        ).length;
    }

    getTotalDurationToday() {
        // Calculate total duration in hours
        return '2.5h'; // Demo data
    }

    getPendingNotesCount() {
        return this.notes.filter(note => !note.completed).length;
    }

    getActionItemsCount() {
        return this.actionItems.filter(item => item.status !== 'completed').length;
    }

    updateRecentActivity() {
        // Update recent activity list
        const activities = [
            { type: 'session', text: 'Completed session with Patient A', time: '2 hours ago' },
            { type: 'note', text: 'Added notes for Patient B', time: '4 hours ago' }
        ];
        
        console.log('Recent activities:', activities);
    }

    // Meetings
    loadMeetingsData() {
        this.renderMeetingsList();
    }

    renderMeetingsList() {
        const meetingsList = document.querySelector('.meetings-list');
        if (!meetingsList) return;

        meetingsList.innerHTML = '';

        this.meetings.forEach(meeting => {
            const meetingCard = this.createMeetingCard(meeting);
            meetingsList.appendChild(meetingCard);
        });
    }

    createMeetingCard(meeting) {
        const card = document.createElement('div');
        card.className = 'meeting-card';
        
        card.innerHTML = `
            <div class="meeting-header">
                <div class="meeting-info">
                    <h3>${meeting.patientName} - ${meeting.type}</h3>
                    <span class="meeting-id">${meeting.id}</span>
                </div>
                <div class="meeting-actions">
                    <button class="btn-icon" title="Play Recording" onclick="app.playRecording('${meeting.id}')">
                        <i class="fas fa-play"></i>
                    </button>
                    <button class="btn-icon" title="View Notes" onclick="app.viewMeetingNotes('${meeting.id}')">
                        <i class="fas fa-sticky-note"></i>
                    </button>
                    <button class="btn-icon" title="Download" onclick="app.downloadRecording('${meeting.id}')">
                        <i class="fas fa-download"></i>
                    </button>
                </div>
            </div>
            <div class="meeting-details">
                <div class="detail-item">
                    <i class="fas fa-calendar"></i>
                    <span>${new Date(meeting.date).toLocaleDateString()}</span>
                </div>
                <div class="detail-item">
                    <i class="fas fa-clock"></i>
                    <span>${meeting.duration} minutes</span>
                </div>
                <div class="detail-item">
                    <i class="fas fa-file-audio"></i>
                    <span>${meeting.recording ? 'Recording Available' : 'No Recording'}</span>
                </div>
            </div>
        `;
        
        return card;
    }

    // Notes
    loadNotesData() {
        this.renderNotesGrid();
    }

    renderNotesGrid() {
        const notesGrid = document.querySelector('.notes-grid');
        if (!notesGrid) return;

        notesGrid.innerHTML = '';

        this.notes.forEach(note => {
            const noteCard = this.createNoteCard(note);
            notesGrid.appendChild(noteCard);
        });
    }

    createNoteCard(note) {
        const card = document.createElement('div');
        card.className = 'note-card';
        
        card.innerHTML = `
            <div class="note-header">
                <h3>${note.title}</h3>
                <span class="note-date">${new Date(note.date).toLocaleDateString()}</span>
            </div>
            <div class="note-content">
                <p>${note.content.substring(0, 150)}${note.content.length > 150 ? '...' : ''}</p>
            </div>
            <div class="note-tags">
                ${note.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
            </div>
            <div class="note-actions">
                <button class="btn-text" onclick="app.editNote('${note.id}')">Edit</button>
                <button class="btn-text" onclick="app.shareNote('${note.id}')">Share</button>
            </div>
        `;
        
        return card;
    }

    // Action Items
    loadActionItemsData() {
        this.renderActionItemsList();
    }

    renderActionItemsList() {
        const actionList = document.querySelector('.action-list');
        if (!actionList) return;

        actionList.innerHTML = '';

        this.actionItems.forEach(item => {
            const actionItem = this.createActionItem(item);
            actionList.appendChild(actionItem);
        });
    }

    createActionItem(item) {
        const div = document.createElement('div');
        div.className = 'action-item';
        
        div.innerHTML = `
            <div class="action-checkbox">
                <input type="checkbox" id="${item.id}" ${item.status === 'completed' ? 'checked' : ''} 
                       onchange="app.toggleActionItem('${item.id}')">
                <label for="${item.id}"></label>
            </div>
            <div class="action-content">
                <h4>${item.title}</h4>
                <p>${item.description}</p>
                <div class="action-meta">
                    <span class="priority ${item.priority}">${item.priority.charAt(0).toUpperCase() + item.priority.slice(1)} Priority</span>
                    <span class="due-date">Due: ${new Date(item.dueDate).toLocaleDateString()}</span>
                    <span class="assigned">Assigned: ${item.assigned}</span>
                </div>
            </div>
            <div class="action-status">
                <span class="status-badge ${item.status.replace(' ', '-')}">${item.status.charAt(0).toUpperCase() + item.status.slice(1)}</span>
            </div>
        `;
        
        return div;
    }

    toggleActionItem(itemId) {
        const item = this.actionItems.find(item => item.id === itemId);
        if (item) {
            item.status = item.status === 'completed' ? 'pending' : 'completed';
            this.saveActionItems();
            this.renderActionItemsList();
        }
    }

    // Modal Management
    showModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.add('active');
        }
    }

    hideModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.remove('active');
        }
    }

    // Meeting Creation
    createNewMeeting(meetingData) {
        const meeting = {
            id: meetingData.meetingId,
            patientName: meetingData.patientName,
            type: meetingData.meetingType,
            date: new Date().toISOString(),
            duration: 0,
            recording: false,
            notes: []
        };

        this.meetings.unshift(meeting);
        this.saveMeetings();
        this.hideModal('newMeetingModal');
        this.switchTab('meetings');
        
        // Start recording if requested
        if (meetingData.startRecording) {
            this.startMeetingRecording(meeting.id);
        }
        
        this.showNotification('Meeting created successfully!', 'success');
    }

    startMeetingRecording(meetingId) {
        // Initialize recording functionality
        this.showNotification('Recording started for meeting ' + meetingId, 'info');
        // In a real app, this would start the actual recording
    }

    // Data Persistence
    loadMeetings() {
        try {
            const stored = localStorage.getItem('clarityai_meetings');
            return stored ? JSON.parse(stored) : this.getDefaultMeetings();
        } catch (error) {
            console.error('Error loading meetings:', error);
            return this.getDefaultMeetings();
        }
    }

    loadNotes() {
        try {
            const stored = localStorage.getItem('clarityai_notes');
            return stored ? JSON.parse(stored) : this.getDefaultNotes();
        } catch (error) {
            console.error('Error loading notes:', error);
            return this.getDefaultNotes();
        }
    }

    loadActionItems() {
        try {
            const stored = localStorage.getItem('clarityai_action_items');
            return stored ? JSON.parse(stored) : this.getDefaultActionItems();
        } catch (error) {
            console.error('Error loading action items:', error);
            return this.getDefaultActionItems();
        }
    }

    saveMeetings() {
        try {
            localStorage.setItem('clarityai_meetings', JSON.stringify(this.meetings));
        } catch (error) {
            console.error('Error saving meetings:', error);
        }
    }

    saveNotes() {
        try {
            localStorage.setItem('clarityai_notes', JSON.stringify(this.notes));
        } catch (error) {
            console.error('Error saving notes:', error);
        }
    }

    saveActionItems() {
        try {
            localStorage.setItem('clarityai_action_items', JSON.stringify(this.actionItems));
        } catch (error) {
            console.error('Error saving action items:', error);
        }
    }

    // Default Data
    getDefaultMeetings() {
        return [
            {
                id: 'MT-2024-001',
                patientName: 'Patient A',
                type: 'Initial Consultation',
                date: new Date('2024-03-08').toISOString(),
                duration: 45,
                recording: true,
                notes: []
            },
            {
                id: 'MT-2024-002',
                patientName: 'Patient B',
                type: 'Follow-up Session',
                date: new Date('2024-03-07').toISOString(),
                duration: 30,
                recording: true,
                notes: []
            }
        ];
    }

    getDefaultNotes() {
        return [
            {
                id: 'note-1',
                title: 'Patient A - Initial Assessment',
                content: 'Patient presents with anxiety symptoms. Reports difficulty sleeping, racing thoughts. Recommends CBT and possible medication evaluation.',
                date: new Date('2024-03-08').toISOString(),
                tags: ['Anxiety', 'Sleep Issues', 'CBT'],
                completed: false
            },
            {
                id: 'note-2',
                title: 'Patient B - Progress Review',
                content: 'Patient showing significant improvement. Reports better mood stability. Continue current treatment plan. Follow-up in 2 weeks.',
                date: new Date('2024-03-07').toISOString(),
                tags: ['Progress', 'Mood', 'Stable'],
                completed: false
            }
        ];
    }

    getDefaultActionItems() {
        return [
            {
                id: 'action-1',
                title: 'Review Patient A\'s medication response',
                description: 'Monitor side effects and efficacy of new prescription',
                priority: 'high',
                dueDate: new Date('2024-03-10').toISOString(),
                assigned: 'Dr. Smith',
                status: 'pending'
            },
            {
                id: 'action-2',
                title: 'Complete documentation for Patient B',
                description: 'Update treatment plan and progress notes',
                priority: 'medium',
                dueDate: new Date('2024-03-08').toISOString(),
                assigned: 'Dr. Smith',
                status: 'completed'
            },
            {
                id: 'action-3',
                title: 'Schedule follow-up with Patient C',
                description: 'Arrange next appointment within 2 weeks',
                priority: 'low',
                dueDate: new Date('2024-03-15').toISOString(),
                assigned: 'Dr. Smith',
                status: 'in-progress'
            }
        ];
    }

    // Utility Functions
    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 16px 24px;
            border-radius: 8px;
            color: white;
            font-weight: 500;
            z-index: 10000;
            transform: translateX(100%);
            transition: transform 0.3s ease;
            ${type === 'success' ? 'background: #10B981;' : 
              type === 'error' ? 'background: #EF4444;' : 
              type === 'warning' ? 'background: #F59E0B;' : 
              'background: #3B82F6;'}
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }

    updateUI() {
        if (this.currentUser) {
            this.updateUserInfo();
        }
    }

    // Event Handlers
    bindEvents() {
        // User type switching
        document.querySelectorAll('input[name="userType"]').forEach(radio => {
            radio.addEventListener('change', (e) => {
                this.handleUserTypeChange(e.target.value);
            });
        });

        // Auth tabs
        document.querySelectorAll('.auth-tab').forEach(tab => {
            tab.addEventListener('click', () => {
                this.switchAuthTab(tab.dataset.tab);
            });
        });

        // Login form
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const email = document.getElementById('loginEmail').value;
                const password = document.getElementById('loginPassword').value;
                const userType = document.querySelector('input[name="userType"]:checked').value;
                this.login(email, password, userType);
            });
        }

        // Sign up form
        const signupForm = document.getElementById('signupForm');
        if (signupForm) {
            signupForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const name = document.getElementById('signupName').value;
                const email = document.getElementById('signupEmail').value;
                const password = document.getElementById('signupPassword').value;
                const confirmPassword = document.getElementById('signupConfirmPassword').value;
                const userType = document.querySelector('input[name="userType"]:checked').value;
                
                this.signup(name, email, password, confirmPassword, userType);
            });
        }

        // Logout
        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => this.logout());
        }

        // Navigation tabs
        document.querySelectorAll('.nav-tab').forEach(tab => {
            tab.addEventListener('click', () => {
                this.switchTab(tab.dataset.tab);
            });
        });

        // New meeting buttons
        document.querySelectorAll('[id*="newMeetingBtn"]').forEach(btn => {
            btn.addEventListener('click', () => {
                this.showModal('newMeetingModal');
            });
        });

        // Modal controls
        const modalClose = document.querySelector('.modal-close');
        if (modalClose) {
            modalClose.addEventListener('click', () => {
                this.hideModal('newMeetingModal');
            });
        }

        const cancelMeeting = document.getElementById('cancelMeeting');
        if (cancelMeeting) {
            cancelMeeting.addEventListener('click', () => {
                this.hideModal('newMeetingModal');
            });
        }

        const startRecording = document.getElementById('startRecording');
        if (startRecording) {
            startRecording.addEventListener('click', () => {
                const meetingData = {
                    meetingId: document.getElementById('meetingId').value,
                    patientName: document.getElementById('patientName').value,
                    meetingType: document.getElementById('meetingType').value,
                    startRecording: true
                };
                
                if (meetingData.meetingId && meetingData.patientName) {
                    this.createNewMeeting(meetingData);
                } else {
                    this.showNotification('Please fill in all required fields', 'error');
                }
            });
        }

        // Action item filters
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                // Filter logic would go here
            });
        });

        // Close modal on outside click
        const modal = document.getElementById('newMeetingModal');
        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.hideModal('newMeetingModal');
                }
            });
        }
    }

    // User Type Change Handler
    handleUserTypeChange(userType) {
        const practitionerFields = document.querySelector('.practitioner-fields');
        const individualFields = document.querySelector('.individual-fields');
        const loginEmail = document.getElementById('loginEmail');
        const signupEmail = document.getElementById('signupEmail');
        const signupName = document.getElementById('signupName');

        if (userType === 'practitioner') {
            // Show practitioner fields
            if (practitionerFields) {
                practitionerFields.style.display = 'block';
                practitionerFields.classList.add('visible');
                practitionerFields.classList.remove('hidden');
            }
            if (individualFields) {
                individualFields.style.display = 'none';
                individualFields.classList.add('hidden');
                individualFields.classList.remove('visible');
            }
            
            // Update placeholders for practitioners
            if (loginEmail) loginEmail.placeholder = 'doctor@hospital.com';
            if (signupEmail) signupEmail.placeholder = 'doctor@hospital.com';
            if (signupName) signupName.placeholder = 'Dr. John Smith';
            
        } else if (userType === 'individual') {
            // Show individual fields
            if (individualFields) {
                individualFields.style.display = 'block';
                individualFields.classList.add('visible');
                individualFields.classList.remove('hidden');
            }
            if (practitionerFields) {
                practitionerFields.style.display = 'none';
                practitionerFields.classList.add('hidden');
                practitionerFields.classList.remove('visible');
            }
            
            // Update placeholders for individuals
            if (loginEmail) loginEmail.placeholder = 'individual@email.com';
            if (signupEmail) signupEmail.placeholder = 'individual@email.com';
            if (signupName) signupName.placeholder = 'John Smith';
        }
    }

    // Auth Tab Switching
    switchAuthTab(tabName) {
        // Update tab buttons
        document.querySelectorAll('.auth-tab').forEach(tab => {
            tab.classList.remove('active');
            if (tab.dataset.tab === tabName) {
                tab.classList.add('active');
            }
        });

        // Update forms
        document.querySelectorAll('.auth-form').forEach(form => {
            form.classList.remove('active');
        });
        
        const activeForm = document.getElementById(tabName + 'Form');
        if (activeForm) {
            activeForm.classList.add('active');
        }
    }

    // Sign Up
    signup(name, email, password, confirmPassword, userType) {
        // Validation
        if (!name || !email || !password || !confirmPassword) {
            this.showNotification('Please fill in all fields', 'error');
            return;
        }

        if (password !== confirmPassword) {
            this.showNotification('Passwords do not match', 'error');
            return;
        }

        if (password.length < 6) {
            this.showNotification('Password must be at least 6 characters', 'error');
            return;
        }

        // Additional validation based on user type
        let userData = {
            id: Date.now(),
            email: email,
            name: name,
            userType: userType,
            role: userType === 'practitioner' ? 'Healthcare Provider' : 'Individual',
            avatar: null,
            createdAt: new Date().toISOString()
        };

        if (userType === 'practitioner') {
            const role = document.getElementById('signupRole').value;
            const licenseNumber = document.getElementById('licenseNumber').value;
            
            if (!role) {
                this.showNotification('Please select your professional role', 'error');
                return;
            }
            
            userData.professionalRole = role.charAt(0).toUpperCase() + role.slice(1);
            userData.licenseNumber = licenseNumber;
            userData.role = userData.professionalRole;
        } else if (userType === 'individual') {
            const dateOfBirth = document.getElementById('dateOfBirth').value;
            const individualId = document.getElementById('individualId').value;
            
            if (!dateOfBirth) {
                this.showNotification('Please enter your date of birth', 'error');
                return;
            }
            
            userData.dateOfBirth = dateOfBirth;
            userData.individualId = individualId;
        }

        this.currentUser = userData;
        localStorage.setItem('clarityai_user', JSON.stringify(userData));
        this.showMainApp();
        this.showNotification('Welcome to ClarityAI, ' + userData.name + '!', 'success');
    }

    // Placeholder functions for future implementation
    playRecording(meetingId) {
        this.showNotification('Playing recording for meeting ' + meetingId, 'info');
    }

    viewMeetingNotes(meetingId) {
        this.showNotification('Viewing notes for meeting ' + meetingId, 'info');
    }

    downloadRecording(meetingId) {
        this.showNotification('Downloading recording for meeting ' + meetingId, 'info');
    }

    editNote(noteId) {
        this.showNotification('Editing note ' + noteId, 'info');
    }

    shareNote(noteId) {
        this.showNotification('Sharing note ' + noteId, 'info');
    }
}

// Initialize the application
let app;
document.addEventListener('DOMContentLoaded', () => {
    app = new ClarityAIPlatform();
});

// Check browser compatibility
if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    console.warn('Your browser may not support audio recording features.');
}
