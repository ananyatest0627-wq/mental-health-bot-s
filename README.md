# Mental Health Assistant with Mood Upliftment (Enhanced)

A responsible, supportive chatbot that assesses mental wellbeing and offers evidence-based mood upliftment activities with **immersive audio feedback**.

## ✨ Features

### Core Functionality
- **5-Question Assessment**: Lightweight mood pattern detection through conversational questions
- **Scoring System**: Invisible scoring (0-10 scale) that determines support level needed
- **Mood-Based Response**: Different pathways based on assessment results
- **Non-Medical Approach**: Explicitly positioned as support, not diagnosis or treatment

### Mood Upliftment Activities
When low mood is detected, users can choose from:

1. **🫁 Breathing Exercise (1 min)** - **ENHANCED WITH SOUND**
   - 4-6 breathing technique (4 seconds in, 6 seconds out)
   - **Real-time visual animation** with pulsing circle that scales with breath
   - **Countdown beeps** for each second (soft, gentle tones)
   - **Audio cues** so users can close their eyes and follow along
   - **Completion chime** when finished
   - 4 complete breath cycles with guided timing

2. **🌍 Grounding Technique (2 min)** - **ENHANCED WITH SOUND**
   - 5-4-3-2-1 sensory awareness exercise
   - Interactive prompts for each sense
   - **Soft beep** when each new prompt appears
   - **Acknowledgment tone** when user responds
   - Helps reconnect with present moment

3. **✨ Gratitude Prompt** - **ENHANCED WITH SOUND**
   - Simple, low-pressure reflection
   - Focuses on small positives
   - Text-based response capture
   - **Gentle audio feedback** for engagement
   - **Completion chime** after sharing

4. **💧 Physical Reset** - **ENHANCED WITH SOUND**
   - Quick physical movement prompts
   - Stretching, posture, hydration
   - **Step-by-step audio cues** for each instruction
   - **Completion chime** when done
   - No exercise prescription

### 🔊 NEW Audio Features

#### Sound Effects Implementation
- **Web Audio API** for high-quality, soft tones
- **No external audio files required** - all sounds generated programmatically
- **Accessible audio design** - gentle, non-jarring frequencies
- **Volume optimized** for relaxation (10% volume with fade effects)

#### Sound Types
1. **Countdown Beeps**: Soft sine wave tones (440-600 Hz) for breath counting
2. **Timer Beeps**: Double-beep pattern for transitions
3. **Acknowledgment Tones**: Single soft beep for user interactions
4. **Completion Chimes**: Three-note ascending pattern (C-E-G) for finished activities

#### Breathing Animation Improvements
- **Earlier animation start** - Visual feedback begins immediately
- **Real-time synchronization** - Animation matches audio countdown precisely
- **Visual states**: "Ready" → "Breathe In" → "Hold" → "Breathe Out"
- **Cycle counter** - Shows which breathing cycle you're on
- **Smooth transitions** between inhale/exhale with CSS animations

### Safety Features
- **Professional Disclaimer**: Clear, calm notice that this is not therapy
- **Resource Links**: Crisis helplines and mental health resources
- **User Control**: All activities are optional, never forced
- **Follow-up Check**: Asks how user feels after each activity

## 🎨 Design

- Clean, modern interface with purple gradient theme
- Smooth animations and transitions
- Progress tracking during assessment
- Responsive design for mobile and desktop
- **Enhanced breathing circle** with dynamic scaling
- Accessible and calming visual design
- **Audio-visual synchronization** for immersive experience

## 📁 File Structure

```
mental-health-assistant/
├── index.html          # Main HTML structure
├── styles.css          # Enhanced styling with breathing animations
├── script.js           # Complete logic with Web Audio API integration
└── README.md          # This file (updated)
```

## 🚀 How to Use

### Option 1: GitHub Pages (Recommended)
1. Upload all files to your GitHub repository
2. Go to repository Settings → Pages
3. Select main branch and root folder
4. Your site will be live at: `https://yourusername.github.io/mental-health-assistant/`

### Option 2: Local Testing
1. Download all files to a folder
2. Open `index.html` in your web browser
3. **Allow audio** when prompted (browser requirement)
4. No server required - works directly

### Option 3: Web Server (For Full Features)
```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx http-server

# Then visit: http://localhost:8000
```

## 🔧 How It Works

### Scoring Logic
```
Each answer has a score:
- Positive answer → 2 points
- Neutral answer → 1 point
- Negative answer → 0 points

Total possible: 10 points (5 questions × 2 max)

Mood levels:
- 70%+ (7-10 pts) → Positive message
- 40-69% (4-6 pts) → Neutral with optional activities
- 0-39% (0-3 pts) → Low mood support offered
```

### Audio Architecture
```
User Interaction → Initialize AudioContext
                ↓
Activity Selected → Play Appropriate Sounds
                ↓
Breathing Exercise:
  - Timer beep → Start signal
  - Count beeps → Each second (1, 2, 3, 4...)
  - Visual sync → Circle scales with audio
  - Completion chime → Activity finished

Grounding/Gratitude:
  - Prompt beep → New question
  - Response tone → User submits answer
  - Completion chime → Exercise done
```

### Breathing Exercise Flow (Enhanced)
```
1. Introduction messages (with audio context initialization)
2. Visual circle appears (150px, ready state)
3. Timer beep plays (double beep)
4. CYCLE 1-4 (repeated):
   a. "Breathe In" label + inhale animation (1.0x → 1.4x scale)
   b. Count: 1, 2, 3, 4 (beep each second)
   c. Brief "Hold" state
   d. "Breathe Out" label + exhale animation (1.4x → 1.0x scale)
   e. Count: 1, 2, 3, 4, 5, 6 (beep each second)
5. "Complete" state with checkmark
6. Completion chime (C-E-G notes)
7. Follow-up question
```

## 🎤 Interview-Ready Explanation

**Use this phrasing:**

> "This system uses a lightweight scoring mechanism to detect mood patterns based on user responses to 5 questions. If the score indicates low mood, it offers evidence-based, non-medical mood-uplifting activities like breathing exercises and grounding techniques—similar to what apps like Headspace or Calm use.
>
> **New in this version**: I've enhanced the breathing exercise with immersive audio feedback using the Web Audio API. Users hear soft countdown beeps for each second, allowing them to close their eyes and follow along purely by audio. The visual animation is synchronized with the audio, creating a multi-sensory experience that improves engagement and relaxation.
>
> The app explicitly disclaims that it's not diagnostic or therapeutic, and recommends professional help when appropriate. The focus is on immediate, safe support, not treatment."

## 🛡️ Ethical Considerations

### What This IS:
- ✅ Mood support tool
- ✅ Evidence-based techniques
- ✅ Signposting to professional help
- ✅ Non-medical intervention
- ✅ Accessible multi-sensory experience

### What This is NOT:
- ❌ Diagnosis tool
- ❌ Therapy replacement
- ❌ Medical advice
- ❌ Crisis intervention service

### Safety Measures:
- Clear disclaimers throughout
- Professional help resources provided
- Crisis helpline information included
- User maintains full control
- No data storage or tracking
- Audio can be disabled if uncomfortable

## 📚 Technical Details

### Technologies Used
- Pure HTML5, CSS3, JavaScript (ES6+)
- **Web Audio API** for sound generation
- **CSS3 Animations** for breathing circle
- No frameworks or dependencies
- No backend required
- No data collection
- No external audio files needed

### Browser Compatibility
- Chrome, Firefox, Safari, Edge (latest versions)
- **Requires user interaction** for audio (browser security policy)
- Mobile responsive (touch-friendly)
- Works offline after initial load
- Web Audio API support (95%+ browsers)

### Audio Technical Specs
- **Oscillator Type**: Sine wave (smoothest, most calming)
- **Frequency Range**: 440-784 Hz (musical range)
- **Volume**: 10% (0.1 gain) with exponential fade
- **Duration**: 120-200ms per beep
- **Latency**: <10ms (Web Audio API scheduling)

### Performance
- **Lightweight**: No audio file loading
- **Efficient**: Sounds generated on-demand
- **Low memory**: ~2KB for audio code
- **Smooth animations**: CSS3 hardware acceleration
- **Battery-friendly**: Minimal CPU usage

### Customization Options
You can easily modify:
- Questions (edit `questions` array in script.js)
- Scoring thresholds (change percentages in `analyzeMood()`)
- Color scheme (update CSS gradient colors)
- Activities (add/remove in `showUpliftMenu()`)
- Resources (edit `offerResources()` function)
- **Sound frequencies** (edit `playSoftBeep()` calls)
- **Breathing timing** (adjust durations in `runBreathCycle()`)
- **Animation speed** (modify CSS `@keyframes breatheIn/breatheOut`)

## 🔮 Future Enhancements (Optional)

- [ ] Volume control slider
- [ ] Alternative sound profiles (nature sounds, chimes)
- [ ] Longer breathing sessions (2-5 minutes)
- [ ] Save preferred activity
- [ ] Multi-language support
- [ ] Dark mode toggle
- [ ] Export conversation transcript
- [ ] Session history (with consent)
- [ ] Background ambient sounds option

## 🐛 Troubleshooting

### Audio Not Playing?
1. **Check browser permissions** - Some browsers block autoplay
2. **User interaction required** - Audio starts after first button click
3. **Volume check** - Ensure device volume is on
4. **Browser compatibility** - Use modern browser (Chrome, Firefox, Safari, Edge)

### Animation Not Smooth?
1. **Enable hardware acceleration** in browser settings
2. **Close other tabs** to free up resources
3. **Update browser** to latest version

### Mobile Issues?
1. **Rotate to portrait** for best experience
2. **Enable sound** in browser settings
3. **Check "Do Not Disturb"** mode isn't blocking audio

## 📝 License

This is a student project. Feel free to use and modify for educational purposes.

## 🙏 Acknowledgments

Built with best practices from mental health apps like:
- **Headspace** (breathing techniques with audio guidance)
- **Calm** (grounding exercises and soundscapes)
- **BetterHelp** (resource signposting)
- **Insight Timer** (meditation audio cues)

### Audio Design Inspired By:
- Mindfulness bell apps (soft, non-intrusive tones)
- Meditation timers (countdown beeps)
- Breathing pace guides (synchronized audio-visual)

---

## 🎯 What's New in This Version

### Enhanced Features:
1. ✅ **Audio countdown beeps** during breathing exercise
2. ✅ **Real-time animation** synchronized with audio
3. ✅ **Earlier animation start** for better engagement
4. ✅ **Completion chimes** for positive reinforcement
5. ✅ **Multi-sensory experience** (visual + audio)
6. ✅ **Eyes-closed capability** - follow by audio alone
7. ✅ **Soft, calming tones** optimized for relaxation
8. ✅ **No external files** - all audio generated in-browser

### Code Improvements:
- Web Audio API integration
- Enhanced CSS animations with scale transforms
- Improved timing precision
- Better state management for breathing cycles
- Audio context initialization on user interaction

---

**Remember**: This is a support tool, not a replacement for professional mental health care. Always encourage users to seek professional help when needed.

🌟 **Version 2.0** - Now with immersive audio feedback for better relaxation and engagement!
