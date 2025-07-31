# NC Lock Management Video Tutorial Scripts

## Overview

This document contains scripts for interactive video tutorials that teach users how to effectively use the NC Lock Management system. Each script includes narration, screen actions, and interactive elements.

## Video 1: Introduction to Record Locking (5 minutes)

### Learning Objectives
- Understand what record locking is and why it's important
- Identify lock status indicators
- Recognize when locks are active

### Script

**[SCENE 1: Title Screen - 0:00-0:10]**

**On Screen:** NC Lock Management System logo with title "Introduction to Record Locking"

**Narration:** "Welcome to the NC Lock Management training series. In this first video, we'll learn the basics of record locking and why it's essential for maintaining data integrity in your quality management system."

**[SCENE 2: Problem Scenario - 0:10-0:45]**

**On Screen:** Split screen animation showing two users working on the same NC record

**Narration:** "Imagine this scenario: Sarah opens NC-12345 to add defect information. At the same time, Mike opens the same record to enter root cause analysis. Sarah finishes first and saves her changes. Then Mike saves his work. What happens? Mike's save overwrites Sarah's changes, and her work is completely lost. This is exactly the problem that record locking solves."

**Interactive Element:** "Pause here and think: Have you ever lost work because someone else was editing the same document? Click 'Continue' when ready."

**[SCENE 3: Lock Solution Demo - 0:45-1:30]**

**On Screen:** Same scenario but with locking enabled

**Narration:** "Now let's see how record locking prevents this problem. When Sarah opens NC-12345, the system automatically locks it for her. Watch the green lock indicator appear at the top of the screen. This means Sarah has exclusive editing access."

**Screen Action:** Show cursor clicking on NC record, green lock appearing

**Narration:** "When Mike tries to open the same record, he sees a red lock indicator with Sarah's name. The system tells him exactly who is working on the record and when they started. Mike can view the record, but he cannot edit it until Sarah is finished."

**Screen Action:** Show second user interface with red lock and user information

**[SCENE 4: Lock Status Indicators - 1:30-2:15]**

**On Screen:** Close-up of different lock indicators

**Narration:** "Let's learn the four main lock status indicators you'll see:"

**Screen Action:** Show each indicator with highlighting

**Narration:** 
- "Green lock: You have editing access - make changes freely"
- "Red lock: Someone else is editing - view only"
- "Yellow warning: Conflict detected - action required"
- "No indicator: Record is available for editing"

**Interactive Element:** "Test your knowledge: What does a red lock mean? A) You can edit, B) Someone else is editing, C) There's an error. Click your answer."

**[SCENE 5: Automatic Lock Management - 2:15-3:00]**

**On Screen:** User navigating between records

**Narration:** "The best part about record locking? It's completely automatic. When you open a record, the lock is acquired automatically. When you navigate to another record or close your browser, the lock is released automatically. You don't need to remember to do anything special."

**Screen Action:** Show user clicking between records, lock indicators changing

**Narration:** "Locks also have a built-in timeout. If you're inactive for 30 minutes, the lock automatically releases so other users aren't blocked unnecessarily."

**[SCENE 6: Best Practices - 3:00-3:45]**

**On Screen:** Checklist animation

**Narration:** "Here are three key best practices to remember:"

**Screen Action:** Animated checklist items appearing

**Narration:**
- "Work efficiently - don't keep records open longer than necessary"
- "Pay attention to lock warnings - they're there to help you"
- "Close records when you're done - be considerate of your teammates"

**Interactive Element:** "Which practice is most important for team collaboration? Vote in the poll on the right side of your screen."

**[SCENE 7: What's Next - 3:45-4:30]**

**On Screen:** Menu of upcoming video topics

**Narration:** "In our next videos, we'll cover handling lock conflicts, advanced lock features, and troubleshooting common issues. But first, let's practice what you've learned with some hands-on exercises."

**Interactive Element:** "Ready to try it yourself? Click 'Start Practice Environment' to work with real lock scenarios in a safe training space."

**[SCENE 8: Summary and Quiz - 4:30-5:00]**

**On Screen:** Key points summary

**Narration:** "Remember: Record locking prevents data loss, happens automatically, and uses clear visual indicators. Take the quick quiz below to test your understanding, then move on to the practice exercises."

**Interactive Element:** 3-question quiz with immediate feedback

---

## Video 2: Handling Lock Conflicts (7 minutes)

### Learning Objectives
- Recognize different types of lock conflicts
- Choose appropriate resolution strategies
- Successfully resolve conflicts without data loss

### Script

**[SCENE 1: Title and Overview - 0:00-0:20]**

**On Screen:** Title "Handling Lock Conflicts" with conflict icons

**Narration:** "Welcome back! In this video, we'll learn how to handle situations where multiple people need to work on the same record. Lock conflicts are normal in collaborative environments - the key is knowing how to resolve them properly."

**[SCENE 2: Types of Conflicts - 0:20-1:15]**

**On Screen:** Three panels showing different conflict types

**Narration:** "There are three main types of conflicts you'll encounter:"

**Panel 1 - Simple Lock Conflict:**
**Screen Action:** Show red lock message
**Narration:** "First, simple lock conflicts - someone else is already editing the record. You'll see their name and how long they've been working on it."

**Panel 2 - Data Update Conflict:**
**Screen Action:** Show update warning dialog
**Narration:** "Second, data update conflicts - the record was changed while you were viewing it. The system warns you before you lose any work."

**Panel 3 - Phase Change Conflict:**
**Screen Action:** Show phase change notification
**Narration:** "Third, phase change conflicts - someone moved the NC to a different workflow phase while you were working on it."

**Interactive Element:** "Pause and consider: Which type of conflict do you think happens most often in your work? We'll reveal the answer at the end."

**[SCENE 3: Simple Conflict Resolution - 1:15-2:30]**

**On Screen:** Live demonstration of encountering a locked record

**Narration:** "Let's start with simple conflicts. I'm trying to open NC-67890, but it's locked by Jennifer Adams. I have several options here."

**Screen Action:** Click through each option

**Narration:** "I can wait for her to finish, request a notification when it becomes available, or view it in read-only mode. For non-urgent work, requesting a notification is usually best - I can work on other tasks and come back when I'm notified."

**Screen Action:** Click "Request Notification" button

**Narration:** "See how the system confirms my request? Now I can work on other records and return to this one later."

**Interactive Element:** "If you needed to edit a locked record urgently, what would you do? Choose the best option from the list."

**[SCENE 4: Data Update Conflicts - 2:30-4:00]**

**On Screen:** Detailed conflict resolution demonstration

**Narration:** "Data update conflicts are more complex but very manageable. Here, I've been viewing NC-54321 for several minutes, and someone else just updated it. Watch what happens when I try to edit a field."

**Screen Action:** Attempt to edit, trigger conflict warning

**Narration:** "The system immediately warns me about the conflict and shows me exactly what changed. I can see that Maria updated the supplier information while I was planning to update the defect codes."

**Screen Action:** Open comparison view

**Narration:** "Since these changes don't conflict with each other, I'll choose to accept her updates and then add my defect codes. This way, we keep both sets of improvements."

**Screen Action:** Select "Accept Updates and Continue" option

**Interactive Element:** "Try it yourself: Use the simulator on the right to practice resolving a data conflict. Click and drag the changes you want to keep."

**[SCENE 5: Complex Multi-User Conflicts - 4:00-5:15]**

**On Screen:** Multi-user conflict scenario

**Narration:** "Sometimes you'll encounter complex situations where multiple people have made changes. Don't panic - the system helps you work through these step by step."

**Screen Action:** Show complex conflict dialog

**Narration:** "Here, three different users made changes to the same record. The Conflict Resolution Wizard shows me each change chronologically and helps me decide what to keep."

**Screen Action:** Work through wizard step by step

**Narration:** "I can accept Alex's root cause analysis, keep Maria's corrective actions, and add my own identification updates. The wizard ensures I don't miss anything and documents my decisions."

**Screen Action:** Complete the merge process

**Narration:** "Notice how I added notes explaining my resolution choices. This helps teammates understand why certain decisions were made."

**[SCENE 6: When to Escalate - 5:15-6:00]**

**On Screen:** Escalation decision tree

**Narration:** "Sometimes conflicts require escalation. Contact your supervisor when:"

**Screen Action:** Animated list appearing

- "Multiple merge attempts fail"
- "Critical business decisions are needed"
- "Technical errors prevent resolution"
- "Other users are unresponsive and work is urgent"

**Narration:** "Remember, it's always better to ask for help than to make the wrong choice and lose important data."

**Interactive Element:** "Review these scenarios and decide which ones require escalation. Check all that apply."

**[SCENE 7: Prevention Tips - 6:00-6:45]**

**On Screen:** Best practices animation

**Narration:** "The best conflicts are the ones that never happen. Here's how to prevent most conflicts:"

**Screen Action:** Tips appearing with icons

**Narration:**
- "Communicate with your team about who's working on what"
- "Use the NC comments to indicate your plans"
- "Work during different times when possible"
- "Complete one record before starting another"

**Interactive Element:** "Which prevention tip would help most in your current workflow? Select one and tell us why in the comment box."

**[SCENE 8: Practice and Summary - 6:45-7:00]**

**On Screen:** Practice environment preview

**Narration:** "Now it's time to practice! The training environment includes realistic conflict scenarios where you can safely learn these skills. Remember: read warnings carefully, consider all options, and document your decisions."

**Interactive Element:** "Click 'Start Conflict Practice' to begin working through real scenarios, or take the knowledge check quiz first to test your understanding."

---

## Video 3: Advanced Lock Features (6 minutes)

### Learning Objectives
- Use advanced lock management features
- Optimize workflow for team collaboration
- Leverage productivity tools

### Script

**[SCENE 1: Introduction - 0:00-0:15]**

**On Screen:** Advanced features menu

**Narration:** "Ready to become a lock management power user? This video covers advanced features that will make you more efficient and help your whole team collaborate better."

**[SCENE 2: Multi-Record Management - 0:15-1:30]**

**On Screen:** NC List view with lock status indicators

**Narration:** "The NC List view is your command center for managing multiple records efficiently. See how each record shows its lock status right in the list?"

**Screen Action:** Scroll through list, highlight different status indicators

**Narration:** "I can quickly identify which records are available for editing and which are locked. For locked records, I can set up notifications in bulk by selecting multiple records and clicking 'Request Notifications'."

**Screen Action:** Select multiple locked records, click bulk notification

**Narration:** "This saves time when you have many records to process. Work on the available ones first, then handle the locked ones as they become available."

**Interactive Element:** "Try the bulk notification feature: Select three locked records in the practice area and request notifications for all of them."

**[SCENE 3: Lock Information Panel - 1:30-2:15]**

**On Screen:** Detailed lock information display

**Narration:** "The Lock Information Panel gives you detailed insights into record usage. Click the information icon next to any locked record to see comprehensive details."

**Screen Action:** Open lock information panel

**Narration:** "You can see who has the lock, when they started, their estimated completion time, and even contact them directly if needed. This is especially useful for coordinating urgent work."

**Screen Action:** Show contact feature

**Interactive Element:** "Explore the Lock Information Panel: Click on different elements to discover what information is available."

**[SCENE 4: Priority Notifications - 2:15-3:00]**

**On Screen:** Priority notification setup

**Narration:** "For urgent work, you can set up priority notifications. These alert you immediately when a record becomes available, instead of waiting for the regular notification cycle."

**Screen Action:** Set up priority notification

**Narration:** "Priority notifications work through email, browser alerts, and even text messages if configured. Use them sparingly - they're designed for truly urgent situations."

**Screen Action:** Show notification preferences

**Interactive Element:** "Set up your notification preferences: Choose which methods you want to receive alerts through."

**[SCENE 5: Team Coordination Features - 3:00-4:00]**

**On Screen:** Team dashboard view

**Narration:** "The Team Dashboard shows your team's lock activity in real-time. You can see who's working on what, identify bottlenecks, and coordinate more effectively."

**Screen Action:** Navigate through team dashboard

**Narration:** "Schedule lock requests for planned work sessions, see upcoming deadlines, and identify records that have been locked for unusually long periods."

**Screen Action:** Show scheduling feature

**Narration:** "The scheduling feature is perfect for quarterly reviews or planned maintenance work. Reserve time slots to avoid conflicts during important deadlines."

**Interactive Element:** "Schedule a lock request: Use the calendar widget to reserve NC-99999 for tomorrow from 2-4 PM."

**[SCENE 6: Productivity Tools - 4:00-5:00]**

**On Screen:** Keyboard shortcuts and quick actions

**Narration:** "Power users love these productivity shortcuts:"

**Screen Action:** Demonstrate each shortcut

**Narration:**
- "Ctrl+L checks lock status instantly"
- "Ctrl+R refreshes record data"
- "Ctrl+N requests notifications for the current record"
- "Escape closes conflict dialogs quickly"

**Screen Action:** Show browser setup tips

**Narration:** "Set up your browser for maximum efficiency: bookmark frequently used records, enable notifications, and use multiple tabs wisely - remember, only one edit session per record."

**Interactive Element:** "Practice the shortcuts: Use Ctrl+L to check the lock status of the record in the practice area."

**[SCENE 7: Analytics and Reporting - 5:00-5:45]**

**On Screen:** Usage analytics dashboard

**Narration:** "Track your team's lock usage patterns to identify optimization opportunities. The analytics dashboard shows peak usage times, most frequently locked records, and conflict hotspots."

**Screen Action:** Navigate through analytics

**Narration:** "Use this data to adjust work schedules, identify training needs, and optimize your workflow. For example, if you see many conflicts on certain records, consider dedicating specific time slots for those."

**Interactive Element:** "Analyze the sample data: What time of day shows the highest lock activity? What does this suggest about scheduling work?"

**[SCENE 8: Integration Features - 5:45-6:00]**

**On Screen:** Integration options menu

**Narration:** "The lock system integrates with calendars, project management tools, and reporting systems. Check with your administrator about available integrations that could streamline your workflow even more."

**Interactive Element:** "Complete your advanced training: Take the final assessment to earn your Power User certification, then explore the integration options available in your organization."

---

## Video 4: Troubleshooting Common Issues (8 minutes)

### Learning Objectives
- Diagnose common lock-related problems
- Apply systematic troubleshooting steps
- Know when to escalate issues

### Script

**[SCENE 1: Introduction - 0:00-0:20]**

**On Screen:** Troubleshooting toolkit animation

**Narration:** "Even the best systems sometimes have hiccups. This video will teach you how to diagnose and solve the most common lock management issues, so you can get back to work quickly and help your colleagues too."

**[SCENE 2: Problem 1 - Can't Edit Fields - 0:20-1:45]**

**On Screen:** Grayed-out fields demonstration

**Narration:** "Problem one: 'I can see the green lock, but I can't edit any fields.' This is frustrating but usually easy to fix."

**Screen Action:** Show the problem occurring

**Narration:** "First, check your browser. Try refreshing the page with F5. If that doesn't work, check for JavaScript errors by pressing F12 and looking at the console tab."

**Screen Action:** Demonstrate F12 developer tools

**Narration:** "Red error messages here indicate browser issues. Try clearing your cache and cookies, or switch to a different browser temporarily."

**Screen Action:** Show cache clearing process

**Narration:** "If the problem persists, check your user permissions. You might have view-only access to this particular phase of the NC workflow."

**Interactive Element:** "Diagnostic practice: Look at the error console in the practice environment. What error do you see, and what does it suggest?"

**[SCENE 3: Problem 2 - Changes Keep Disappearing - 1:45-3:15]**

**On Screen:** Data loss scenario

**Narration:** "Problem two: 'My changes keep disappearing after I save them.' This usually means you have multiple browser tabs open for the same record."

**Screen Action:** Show multiple tabs causing confusion

**Narration:** "The solution is simple but important: close all tabs except one, then refresh the remaining tab. The system works best with one editing session per record."

**Screen Action:** Close duplicate tabs, refresh

**Narration:** "Another cause is ignoring conflict warnings. When you see a yellow warning, read it carefully before proceeding. Dismissing warnings can lead to lost work."

**Screen Action:** Show proper conflict handling

**Narration:** "Always save your work frequently while editing. This protects against browser crashes and extends your lock timeout."

**Interactive Element:** "Identify the cause: Look at this scenario and determine why the user's changes are being lost. Select from the multiple choice options."

**[SCENE 4: Problem 3 - Stuck Locks - 3:15-4:30]**

**On Screen:** Lock that won't release

**Narration:** "Problem three: 'The system says someone is editing this record, but they say they're not.' These 'zombie locks' happen when browsers crash or network connections are lost."

**Screen Action:** Show stuck lock scenario

**Narration:** "First, confirm with the supposed lock holder that they're really not using the record. If they're not, wait 15 minutes for the automatic timeout."

**Screen Action:** Show timeout process

**Narration:** "If you can't wait, contact your supervisor or IT support. They can override stuck locks, but they need to document the business reason."

**Screen Action:** Show escalation process

**Narration:** "To prevent stuck locks: always close records properly when you're done, and don't just close your browser without saving your work."

**Interactive Element:** "Stuck lock simulator: Practice identifying when a lock is genuinely stuck versus when someone is actually still working."

**[SCENE 5: Problem 4 - Network Issues - 4:30-5:45]**

**On Screen:** Connection error messages

**Narration:** "Problem four: 'I keep getting disconnected' or 'Real-time updates aren't working.' These are network connectivity issues."

**Screen Action:** Show connection error scenarios

**Narration:** "Check your internet connection first - try loading another website. If that works, the problem might be with the application servers."

**Screen Action:** Show network testing

**Narration:** "You can continue working during network issues, but be extra careful about lock conflicts. Refresh pages manually to check lock status since automatic updates won't work."

**Screen Action:** Show manual refresh technique

**Narration:** "For persistent network problems, try using a wired connection instead of WiFi, or contact your IT support team."

**Interactive Element:** "Network troubleshooting: Work through this network problem scenario and identify the best solution."

**[SCENE 6: Problem 5 - Performance Issues - 5:45-6:45]**

**On Screen:** Slow system demonstration  

**Narration:** "Problem five: 'Everything is running slowly.' Performance issues can make lock management frustrating."

**Screen Action:** Show slow loading scenarios

**Narration:** "Close unnecessary browser tabs and applications to free up memory. Clear your browser cache regularly - old data can slow things down."

**Screen Action:** Demonstrate optimization steps

**Narration:** "If everyone is experiencing slowness, it might be a system-wide issue. Check with colleagues and report it to IT support if widespread."

**Screen Action:** Show system status checking

**Narration:** "Work during off-peak hours when possible, and process records in smaller batches during busy periods."

**Interactive Element:** "Performance optimization: Try these optimization steps in the practice environment and measure the improvement."

**[SCENE 7: When to Get Help - 6:45-7:30]**

**On Screen:** Decision tree for escalation

**Narration:** "Know when to escalate problems. Contact IT support when:"

**Screen Action:** Animated decision tree

**Narration:**
- "Basic troubleshooting doesn't solve the problem"
- "You see error messages you don't understand"
- "Multiple users are affected"
- "Data integrity might be at risk"

**Screen Action:** Show support contact information

**Narration:** "When contacting support, include: your username, the time the problem occurred, the exact error message, and what you were trying to do."

**Interactive Element:** "Practice reporting: Write a good support ticket for the problem scenario shown. Include all necessary information."

**[SCENE 8: Prevention and Best Practices - 7:30-8:00]**

**On Screen:** Best practices checklist

**Narration:** "Prevention is always better than troubleshooting. Follow these practices to avoid most problems:"

**Screen Action:** Checklist animation

**Narration:**
- "Keep your browser updated and restart it regularly"
- "Save work frequently and close records when done"
- "Use stable network connections for important work"
- "Report recurring issues to help identify system problems"

**Interactive Element:** "Create your action plan: Which troubleshooting techniques will you try first for each type of problem? Rank them in order of preference."

---

## Interactive Training Module Specifications

### Technical Requirements

#### Platform Compatibility
```yaml
Supported Platforms:
  Desktop Browsers:
    - Chrome 90+
    - Firefox 88+
    - Edge 90+
    - Safari 14+
  
  Mobile Browsers:
    - Chrome Mobile 90+
    - Safari Mobile 14+
    - Samsung Internet 14+
  
  Screen Resolutions:
    - Minimum: 1024x768
    - Recommended: 1920x1080
    - Mobile: 375x667 minimum
```

#### Interactive Elements

```javascript
// Interactive quiz component
class InteractiveQuiz {
    constructor(questions, feedbackMode = 'immediate') {
        this.questions = questions;
        this.feedbackMode = feedbackMode;
        this.currentQuestion = 0;
        this.score = 0;
    }

    showQuestion(index) {
        const question = this.questions[index];
        return `
            <div class="quiz-question">
                <h3>${question.text}</h3>
                <div class="quiz-options">
                    ${question.options.map((option, i) => 
                        `<button onclick="selectAnswer(${i})" class="quiz-option">
                            ${option.text}
                        </button>`
                    ).join('')}
                </div>
            </div>
        `;
    }

    selectAnswer(optionIndex) {
        const question = this.questions[this.currentQuestion];
        const isCorrect = question.options[optionIndex].correct;
        
        if (this.feedbackMode === 'immediate') {
            this.showFeedback(isCorrect, question.options[optionIndex].explanation);
        }
        
        if (isCorrect) this.score++;
        this.nextQuestion();
    }
}
```

#### Practice Environment

```javascript
// Lock simulation environment
class LockSimulator {
    constructor() {
        this.records = new Map();
        this.users = ['John Smith', 'Sarah Johnson', 'Mike Chen', 'Lisa Wang'];
        this.currentUser = 'Training User';
    }

    createRecord(id, phase = 'Identification') {
        this.records.set(id, {
            id,
            phase,
            locked: false,
            lockedBy: null,
            lockedAt: null,
            data: {
                supplier: '',
                defectCodes: [],
                rootCause: ''
            }
        });
    }

    acquireLock(recordId, userId = this.currentUser) {
        const record = this.records.get(recordId);
        if (!record) throw new Error('Record not found');
        
        if (record.locked && record.lockedBy !== userId) {
            return {
                success: false,
                error: 'LOCK_CONFLICT',
                lockedBy: record.lockedBy,
                lockedAt: record.lockedAt
            };
        }

        record.locked = true;
        record.lockedBy = userId;
        record.lockedAt = new Date();
        
        return { success: true, lockInfo: record };
    }

    simulateConflict(recordId, conflictType = 'DATA_UPDATE') {
        const record = this.records.get(recordId);
        const otherUser = this.users[Math.floor(Math.random() * this.users.length)];
        
        switch (conflictType) {
            case 'DATA_UPDATE':
                record.data.supplier = 'Updated by ' + otherUser;
                return {
                    type: 'DATA_UPDATE',
                    updatedBy: otherUser,
                    updatedAt: new Date(),
                    changes: ['Supplier Information']
                };
            
            case 'PHASE_CHANGE':
                record.phase = 'Discrepancy';
                return {
                    type: 'PHASE_CHANGE',
                    changedBy: otherUser,
                    newPhase: 'Discrepancy',
                    changedAt: new Date()
                };
        }
    }
}
```

### Assessment Integration

#### Progress Tracking
```javascript
class TrainingProgress {
    constructor(userId) {
        this.userId = userId;
        this.progress = {
            videosWatched: [],
            quizzesPassed: [],
            practiceCompleted: [],
            overallScore: 0,
            certificationLevel: 'None'
        };
    }

    recordVideoCompletion(videoId, watchTime, totalTime) {
        const completionPercentage = (watchTime / totalTime) * 100;
        
        if (completionPercentage >= 80) {
            this.progress.videosWatched.push({
                videoId,
                completedAt: new Date(),
                completionPercentage
            });
            
            this.updateOverallProgress();
        }
    }

    recordQuizScore(quizId, score, maxScore) {
        const percentage = (score / maxScore) * 100;
        
        this.progress.quizzesPassed.push({
            quizId,
            score,
            maxScore,
            percentage,
            completedAt: new Date()
        });
        
        this.updateCertificationLevel();
    }

    updateCertificationLevel() {
        const avgScore = this.getAverageQuizScore();
        
        if (avgScore >= 90) {
            this.progress.certificationLevel = 'Gold';
        } else if (avgScore >= 80) {
            this.progress.certificationLevel = 'Silver';
        } else if (avgScore >= 70) {
            this.progress.certificationLevel = 'Bronze';
        }
    }
}
```

### Accessibility Features

#### Screen Reader Support
```html
<!-- Video with comprehensive accessibility -->
<video controls aria-describedby="video-description">
    <source src="lock-management-intro.mp4" type="video/mp4">
    <track kind="captions" src="lock-management-intro-en.vtt" srclang="en" label="English">
    <track kind="descriptions" src="lock-management-intro-desc.vtt" srclang="en" label="English Descriptions">
</video>

<div id="video-description" class="sr-only">
    This video demonstrates the NC Lock Management system interface, 
    showing how lock indicators appear and change as users interact with records.
</div>
```

#### Keyboard Navigation
```javascript
// Keyboard navigation for interactive elements
class AccessibleInteractivity {
    constructor() {
        this.currentFocus = 0;
        this.focusableElements = [];
        this.setupKeyboardHandlers();
    }

    setupKeyboardHandlers() {
        document.addEventListener('keydown', (e) => {
            switch (e.key) {
                case 'Tab':
                    if (!e.shiftKey) {
                        this.focusNext();
                    } else {
                        this.focusPrevious();
                    }
                    e.preventDefault();
                    break;
                
                case 'Enter':
                case ' ':
                    this.activateCurrentElement();
                    e.preventDefault();
                    break;
                
                case 'Escape':
                    this.closeCurrentDialog();
                    break;
            }
        });
    }

    focusNext() {
        this.currentFocus = (this.currentFocus + 1) % this.focusableElements.length;
        this.focusableElements[this.currentFocus].focus();
    }

    announceToScreenReader(message) {
        const announcement = document.createElement('div');
        announcement.setAttribute('aria-live', 'polite');
        announcement.setAttribute('aria-atomic', 'true');
        announcement.className = 'sr-only';
        announcement.textContent = message;
        
        document.body.appendChild(announcement);
        setTimeout(() => document.body.removeChild(announcement), 1000);
    }
}
```

### Multilingual Support Structure

#### Content Localization Framework
```json
{
  "video_1": {
    "en": {
      "title": "Introduction to Record Locking",
      "narration": {
        "scene_1": "Welcome to the NC Lock Management training series...",
        "scene_2": "Imagine this scenario: Sarah opens NC-12345..."
      },
      "interactive": {
        "quiz_1": {
          "question": "What does a red lock indicator mean?",
          "options": [
            {"text": "You can edit the record", "correct": false},
            {"text": "Someone else is editing", "correct": true},
            {"text": "There's an error", "correct": false}
          ]
        }
      }
    },
    "es": {
      "title": "Introducción al Bloqueo de Registros",
      "narration": {
        "scene_1": "Bienvenido a la serie de capacitación del Sistema de Gestión de Bloqueo NC...",
        "scene_2": "Imagina este escenario: Sarah abre NC-12345..."
      }
    },
    "fr": {
      "title": "Introduction au Verrouillage d'Enregistrement",  
      "narration": {
        "scene_1": "Bienvenue dans la série de formation sur le système de gestion de verrouillage NC...",
        "scene_2": "Imaginez ce scénario: Sarah ouvre NC-12345..."
      }
    }
  }
}
```

These video tutorial scripts provide comprehensive, interactive training content that can be adapted for different learning styles and technical proficiency levels. The scripts include built-in assessment opportunities, hands-on practice elements, and accessibility considerations for inclusive learning.