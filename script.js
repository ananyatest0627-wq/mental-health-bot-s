// ========================================
// MENTAL HEALTH ASSISTANT WITH MOOD UPLIFT
// Enhanced with Sound Effects
// ========================================

// Audio Context for sound effects
let audioContext = null;

// Initialize Audio Context (user interaction required)
function initAudioContext() {
    if (!audioContext) {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }
    return audioContext;
}

// Play soft beep sound
function playSoftBeep(frequency = 440, duration = 0.15) {
    try {
        const ctx = initAudioContext();
        const oscillator = ctx.createOscillator();
        const gainNode = ctx.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(ctx.destination);
        
        oscillator.frequency.value = frequency;
        oscillator.type = 'sine';
        
        // Soft volume with fade
        gainNode.gain.setValueAtTime(0, ctx.currentTime);
        gainNode.gain.linearRampToValueAtTime(0.1, ctx.currentTime + 0.01);
        gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);
        
        oscillator.start(ctx.currentTime);
        oscillator.stop(ctx.currentTime + duration);
    } catch (e) {
        console.log('Audio not available:', e);
    }
}

// Play timer beep (double beep)
function playTimerBeep() {
    playSoftBeep(520, 0.12);
    setTimeout(() => playSoftBeep(520, 0.12), 150);
}

// Play countdown beep
function playCountBeep(count) {
    // Different frequencies for different counts
    const frequency = count <= 3 ? 600 : 480;
    playSoftBeep(frequency, 0.15);
}

// Play completion chime
function playCompletionChime() {
    playSoftBeep(523, 0.15); // C
    setTimeout(() => playSoftBeep(659, 0.15), 120); // E
    setTimeout(() => playSoftBeep(784, 0.2), 240); // G
}

// Questions with scoring
const questions = [
    {
        id: 1,
        text: "How have you been feeling overall this week?",
        options: [
            { text: "Pretty good, no major complaints", score: 2 },
            { text: "Up and down, but managing", score: 1 },
            { text: "Not great, struggling a bit", score: 0 }
        ]
    },
    {
        id: 2,
        text: "How's your energy level been?",
        options: [
            { text: "Good, I feel motivated", score: 2 },
            { text: "Low at times, but okay", score: 1 },
            { text: "Very low, hard to get going", score: 0 }
        ]
    },
    {
        id: 3,
        text: "Have you felt overwhelmed recently?",
        options: [
            { text: "Not really", score: 2 },
            { text: "Sometimes", score: 1 },
            { text: "Yes, frequently", score: 0 }
        ]
    },
    {
        id: 4,
        text: "How's your sleep been?",
        options: [
            { text: "Sleeping fine", score: 2 },
            { text: "Some trouble, but manageable", score: 1 },
            { text: "Really struggling with sleep", score: 0 }
        ]
    },
    {
        id: 5,
        text: "Do you feel like you have support when you need it?",
        options: [
            { text: "Yes, I have people I can talk to", score: 2 },
            { text: "Sometimes, not always", score: 1 },
            { text: "Not really, I feel alone", score: 0 }
        ]
    }
];

// State management
let currentQuestionIndex = 0;
let totalScore = 0;
const maxScore = 10; // 5 questions × 2 max points

// DOM elements
const chatArea = document.getElementById('chatArea');
const optionsArea = document.getElementById('optionsArea');
const inputArea = document.getElementById('inputArea');
const userInput = document.getElementById('userInput');
const sendBtn = document.getElementById('sendBtn');
const progressBar = document.getElementById('progressBar');
const progressText = document.getElementById('progressText');

// Initialize
window.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        displayMessage("Hi there! I'm here to check in with you. This will take just a few minutes.", "bot");
        setTimeout(() => {
            displayMessage("Remember, I'm not a therapist, just a supportive tool. Your answers are private.", "bot");
            setTimeout(() => {
                startQuestionnaire();
            }, 2000);
        }, 2000);
    }, 500);
});

// ========================================
// QUESTIONNAIRE FLOW
// ========================================

function startQuestionnaire() {
    showQuestion(currentQuestionIndex);
}

function showQuestion(index) {
    const question = questions[index];
    
    // Update progress
    const progress = ((index + 1) / questions.length) * 100;
    progressBar.style.width = progress + '%';
    progressText.textContent = `Question ${index + 1} of ${questions.length}`;
    
    // Display question
    setTimeout(() => {
        displayMessage(question.text, "bot");
        
        // Show options
        setTimeout(() => {
            showOptions(question.options.map(opt => ({
                text: opt.text,
                action: () => handleAnswer(opt)
            })));
        }, 800);
    }, 500);
}

function handleAnswer(selectedOption) {
    // Initialize audio context on first interaction
    initAudioContext();
    
    // Add score
    totalScore += selectedOption.score;
    
    // Display user's choice
    displayMessage(selectedOption.text, "user");
    
    // Clear options
    clearOptions();
    
    // Move to next question or analyze mood
    currentQuestionIndex++;
    
    if (currentQuestionIndex < questions.length) {
        setTimeout(() => {
            showQuestion(currentQuestionIndex);
        }, 1000);
    } else {
        // All questions done
        setTimeout(() => {
            analyzeMood();
        }, 1000);
    }
}

// ========================================
// MOOD ANALYSIS
// ========================================

function analyzeMood() {
    progressText.textContent = "Assessment complete";
    
    displayMessage("Thank you for sharing. Let me process your responses...", "bot");
    
    setTimeout(() => {
        const scorePercentage = (totalScore / maxScore) * 100;
        
        if (scorePercentage >= 70) {
            showPositiveMessage();
        } else if (scorePercentage >= 40) {
            showNeutralMessage();
        } else {
            showLowMoodSupport();
        }
    }, 2000);
}

function showPositiveMessage() {
    displayMessage("It sounds like you're doing pretty well overall! That's great to hear.", "bot");
    
    setTimeout(() => {
        displayMessage("Keep taking care of yourself. Remember, it's okay to reach out if things change.", "bot");
        setTimeout(() => {
            showFinalOptions();
        }, 2000);
    }, 2000);
}

function showNeutralMessage() {
    displayMessage("It sounds like you're managing, but things might feel a bit challenging right now.", "bot");
    
    setTimeout(() => {
        displayMessage("That's completely normal. Would you like some quick techniques that might help you feel a bit better?", "bot");
        
        setTimeout(() => {
            showOptions([
                { text: "Yes, let's try something", action: showUpliftMenu },
                { text: "No thanks, I'm okay", action: showDisclaimer }
            ]);
        }, 1500);
    }, 2000);
}

function showLowMoodSupport() {
    displayMessage("Based on your responses, it seems like today might be a bit heavy.", "bot");
    
    setTimeout(() => {
        displayMessage("This isn't a diagnosis, but would you like to try a quick mood-uplifting activity? It might help you feel a little lighter.", "bot");
        
        setTimeout(() => {
            showOptions([
                { text: "Yes, let's try something", action: showUpliftMenu },
                { text: "No thanks, I'm okay", action: showDisclaimer }
            ]);
        }, 1500);
    }, 2000);
}

// ========================================
// MOOD UPLIFT ACTIVITIES MENU
// ========================================

function showUpliftMenu() {
    clearOptions();
    
    displayMessage("Great! Pick what feels right for you right now:", "bot");
    
    setTimeout(() => {
        showOptions([
            { text: "🫁 Breathing exercise (1 min)", action: breathingExercise },
            { text: "🌍 Grounding technique (2 min)", action: groundingExercise },
            { text: "✨ Quick gratitude prompt", action: gratitudePrompt },
            { text: "💧 Simple reset (stretch/water)", action: physicalReset }
        ]);
    }, 800);
}

// ========================================
// ACTIVITY 1: BREATHING EXERCISE (Enhanced)
// ========================================

function breathingExercise() {
    clearOptions();
    
    displayMessage("Let's do this together. Find a comfortable position.", "bot");
    
    setTimeout(() => {
        displayMessage("Close your eyes if you'd like, or keep them on the screen.", "bot");
        
        setTimeout(() => {
            displayMessage("We'll do 4 breathing cycles together. Listen for the gentle beeps.", "bot");
            
            setTimeout(() => {
                // Start breathing animation early
                startBreathingAnimation();
            }, 1500);
        }, 2000);
    }, 1500);
}

function startBreathingAnimation() {
    // Create breathing circle container
    const circleContainer = document.createElement('div');
    circleContainer.className = 'message activity';
    
    const circleContent = document.createElement('div');
    circleContent.className = 'message-content';
    
    const circleDiv = document.createElement('div');
    circleDiv.className = 'breathing-circle';
    circleDiv.innerHTML = `
        <div class="breath-label">Ready</div>
        <div class="breath-count"></div>
    `;
    
    circleContent.appendChild(circleDiv);
    circleContainer.appendChild(circleContent);
    chatArea.appendChild(circleContainer);
    chatArea.scrollTop = chatArea.scrollHeight;
    
    const label = circleDiv.querySelector('.breath-label');
    const count = circleDiv.querySelector('.breath-count');
    
    let cycleCount = 0;
    const totalCycles = 4;
    
    // Start after short delay
    setTimeout(() => {
        playTimerBeep();
        runBreathCycle();
    }, 1000);
    
    function runBreathCycle() {
        if (cycleCount >= totalCycles) {
            // Completion
            circleDiv.className = 'breathing-circle hold';
            label.textContent = 'Complete';
            count.textContent = '✓';
            playCompletionChime();
            
            setTimeout(() => {
                displayMessage("Wonderful. You did it. Take a moment to notice how you feel.", "bot");
                setTimeout(() => {
                    showFollowUp();
                }, 2500);
            }, 1500);
            return;
        }
        
        cycleCount++;
        
        // INHALE PHASE (4 seconds)
        label.textContent = 'Breathe In';
        circleDiv.className = 'breathing-circle inhale';
        
        // Countdown with beeps
        for (let i = 1; i <= 4; i++) {
            setTimeout(() => {
                count.textContent = i;
                playCountBeep(i);
            }, (i - 1) * 1000);
        }
        
        // HOLD PHASE (brief)
        setTimeout(() => {
            label.textContent = 'Hold';
            count.textContent = '';
            circleDiv.className = 'breathing-circle hold';
        }, 4000);
        
        // EXHALE PHASE (6 seconds)
        setTimeout(() => {
            label.textContent = 'Breathe Out';
            circleDiv.className = 'breathing-circle exhale';
            
            // Countdown with beeps
            for (let i = 1; i <= 6; i++) {
                setTimeout(() => {
                    count.textContent = i;
                    playCountBeep(i);
                }, (i - 1) * 1000);
            }
        }, 4500);
        
        // Next cycle
        setTimeout(() => {
            runBreathCycle();
        }, 11000); // 4s inhale + 0.5s hold + 6s exhale + 0.5s pause
    }
}

// ========================================
// ACTIVITY 2: GROUNDING EXERCISE (5-4-3-2-1)
// ========================================

function groundingExercise() {
    clearOptions();
    
    displayMessage("This is called the 5-4-3-2-1 technique. It helps you reconnect with the present moment.", "bot");
    
    const prompts = [
        "Name 5 things you can SEE around you right now.",
        "Name 4 things you can FEEL (texture, temperature, your clothes, the chair...).",
        "Name 3 things you can HEAR right now.",
        "Name 2 things you can SMELL (or like the smell of).",
        "Name 1 thing you can TASTE (or recently tasted)."
    ];
    
    let promptIndex = 0;
    
    function askNextPrompt() {
        if (promptIndex < prompts.length) {
            setTimeout(() => {
                displayMessage(prompts[promptIndex], "bot");
                playSoftBeep(440, 0.2);
                promptIndex++;
                
                setTimeout(() => {
                    enableUserInput(() => {
                        const userResponse = userInput.value.trim();
                        if (userResponse) {
                            displayMessage(userResponse, "user");
                            userInput.value = '';
                            playSoftBeep(520, 0.15);
                            
                            if (promptIndex < prompts.length) {
                                askNextPrompt();
                            } else {
                                disableUserInput();
                                setTimeout(() => {
                                    displayMessage("Well done. That's grounding. You're here, in this moment.", "bot");
                                    playCompletionChime();
                                    setTimeout(() => {
                                        showFollowUp();
                                    }, 2000);
                                }, 1000);
                            }
                        }
                    });
                }, 800);
            }, 1000);
        }
    }
    
    askNextPrompt();
}

// ========================================
// ACTIVITY 3: GRATITUDE PROMPT
// ========================================

function gratitudePrompt() {
    clearOptions();
    
    displayMessage("Let's try something small but powerful.", "bot");
    
    setTimeout(() => {
        displayMessage("Can you name ONE small thing that didn't go wrong today?", "bot");
        playSoftBeep(440, 0.2);
        
        setTimeout(() => {
            enableUserInput(() => {
                const userResponse = userInput.value.trim();
                if (userResponse) {
                    displayMessage(userResponse, "user");
                    userInput.value = '';
                    disableUserInput();
                    playCompletionChime();
                    
                    setTimeout(() => {
                        displayMessage("That's good. Sometimes noticing what's okay helps more than we think.", "bot");
                        setTimeout(() => {
                            showFollowUp();
                        }, 2000);
                    }, 1000);
                }
            });
        }, 1500);
    }, 1500);
}

// ========================================
// ACTIVITY 4: PHYSICAL RESET
// ========================================

function physicalReset() {
    clearOptions();
    
    const steps = [
        "Let's do a quick physical reset.",
        "Stand up if you can (or just sit up straighter).",
        "Roll your shoulders back 3 times.",
        "Stretch your arms above your head.",
        "Take a deep breath in and out.",
        "Take a sip of water if you have any nearby.",
        "Done. Small resets matter."
    ];
    
    displayStepByStep(steps, 3000, () => {
        playCompletionChime();
        setTimeout(() => {
            showFollowUp();
        }, 1000);
    }, true);
}

// ========================================
// FOLLOW-UP AFTER ACTIVITY
// ========================================

function showFollowUp() {
    displayMessage("How are you feeling now?", "bot");
    
    setTimeout(() => {
        showOptions([
            { 
                text: "A bit better", 
                action: () => {
                    clearOptions();
                    displayMessage("A bit better", "user");
                    playCompletionChime();
                    setTimeout(() => {
                        displayMessage("That's great to hear. Take care of yourself.", "bot");
                        setTimeout(() => {
                            showDisclaimer();
                        }, 1500);
                    }, 800);
                }
            },
            { 
                text: "About the same", 
                action: () => {
                    clearOptions();
                    displayMessage("About the same", "user");
                    setTimeout(() => {
                        displayMessage("That's okay too. These things take time. Would you like to try something else?", "bot");
                        setTimeout(() => {
                            showOptions([
                                { text: "Yes, show me other options", action: showUpliftMenu },
                                { text: "No, I'm done for now", action: showDisclaimer }
                            ]);
                        }, 1500);
                    }, 800);
                }
            },
            { 
                text: "Not really helping", 
                action: () => {
                    clearOptions();
                    displayMessage("Not really helping", "user");
                    setTimeout(() => {
                        displayMessage("I understand. It's okay if this doesn't feel right for you right now.", "bot");
                        setTimeout(() => {
                            showDisclaimer();
                        }, 1500);
                    }, 800);
                }
            }
        ]);
    }, 1000);
}

// ========================================
// DISCLAIMER & RESOURCES
// ========================================

function showDisclaimer() {
    clearOptions();
    
    const disclaimer = "Just so you know: these activities are meant to support your mood in the moment. They're not a substitute for professional care.\n\nIf low mood continues, please consider talking to a qualified healthcare professional.";
    
    displayMessage(disclaimer, "disclaimer");
    
    setTimeout(() => {
        showOptions([
            { text: "Got it, thanks", action: showFinalOptions },
            { text: "Show me resources", action: offerResources }
        ]);
    }, 2000);
}

function offerResources() {
    clearOptions();
    
    displayMessage("Here are some resources that might help:", "bot");
    
    setTimeout(() => {
        const resourcesHtml = `
            <div class="resource-list">
                <div class="resource-item">
                    <strong>Crisis Text Line</strong>
                    <div class="link">Text HOME to 741741</div>
                    <div class="description">24/7 support via text</div>
                </div>
                <div class="resource-item">
                    <strong>NAMI Helpline</strong>
                    <div class="link">1-800-950-NAMI (6264)</div>
                    <div class="description">Mental health information and support</div>
                </div>
                <div class="resource-item">
                    <strong>BetterHelp</strong>
                    <div class="link">betterhelp.com</div>
                    <div class="description">Online therapy platform</div>
                </div>
                <div class="resource-item">
                    <strong>988 Suicide & Crisis Lifeline</strong>
                    <div class="link">Call or text 988</div>
                    <div class="description">24/7 crisis support</div>
                </div>
            </div>
        `;
        
        displayMessage(resourcesHtml, "bot", true);
        
        setTimeout(() => {
            showFinalOptions();
        }, 2000);
    }, 1000);
}

function showFinalOptions() {
    clearOptions();
    
    displayMessage("Is there anything else I can help with?", "bot");
    
    setTimeout(() => {
        showOptions([
            { 
                text: "Restart assessment", 
                action: () => {
                    location.reload();
                }
            },
            { 
                text: "I'm done, thank you", 
                action: () => {
                    clearOptions();
                    displayMessage("I'm done, thank you", "user");
                    playCompletionChime();
                    setTimeout(() => {
                        displayMessage("Take care of yourself. You matter. 💜", "bot");
                    }, 800);
                }
            }
        ]);
    }, 1000);
}

// ========================================
// UTILITY FUNCTIONS
// ========================================

function displayMessage(text, type = "bot", isHtml = false) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    
    if (isHtml) {
        contentDiv.innerHTML = text;
    } else {
        contentDiv.textContent = text;
    }
    
    messageDiv.appendChild(contentDiv);
    chatArea.appendChild(messageDiv);
    
    // Scroll to bottom
    chatArea.scrollTop = chatArea.scrollHeight;
}

function showOptions(optionsArray) {
    clearOptions();
    
    optionsArray.forEach(option => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.textContent = option.text;
        btn.onclick = option.action;
        optionsArea.appendChild(btn);
    });
}

function clearOptions() {
    optionsArea.innerHTML = '';
}

function enableUserInput(callback) {
    inputArea.style.display = 'flex';
    userInput.focus();
    
    sendBtn.onclick = callback;
    userInput.onkeypress = (e) => {
        if (e.key === 'Enter') {
            callback();
        }
    };
}

function disableUserInput() {
    inputArea.style.display = 'none';
    userInput.value = '';
}

function displayStepByStep(steps, delay, callback, withBeeps = false) {
    let index = 0;
    
    function showNext() {
        if (index < steps.length) {
            displayMessage(steps[index], "activity");
            if (withBeeps) {
                playSoftBeep(480, 0.15);
            }
            index++;
            setTimeout(showNext, delay);
        } else {
            if (callback) callback();
        }
    }
    
    showNext();
}
