# TimeGarden V34

## An Interactive Nature-Inspired Countdown Timer

**Watch your time grow.**

---

## Table of Contents

1. Project Overview
2. Project Objectives
3. Key Features
4. Intended Users
5. Technologies Used
6. Application Architecture
7. Project Structure
8. Installation and Setup
9. How to Use TimeGarden
10. Developer Tools
11. Development History
12. Testing and Verification
13. Current Limitations
14. Future Development
15. Academic Context
16. Demonstration Video
17. Technical Resources

---

## 1. Project Overview

TimeGarden is a creative, interactive countdown timer developed using React Native and Expo as part of the BSc (Hons) Computing Year 2 Smartphone Apps module at Bath Spa University.

The application transforms a conventional countdown timer into an interactive digital garden. Rather than relying exclusively on numerical countdowns, TimeGarden visually represents the passage of time through the gradual growth of a sunflower containing 24 petals.

The application combines time management, nature-inspired visualisation, interactive animations and audio feedback to create an engaging user experience.

TimeGarden has undergone multiple stages of iterative development, progressing from its initial concept to Version 34. Each development stage has focused on improving functionality, visual design, user experience and cross-platform compatibility.

---

## 2. Project Objectives

- Develop a functional cross-platform smartphone application.
- Explore creative alternatives to conventional countdown timers.
- Provide an engaging visual representation of time.
- Implement interactive touch-based functionality.
- Develop a consistent and accessible user interface.
- Support desktop, iOS and Android environments.
- Apply iterative development and usability improvements.
- Explore animation, audio integration and responsive interface design.
- Develop original application branding.
- Apply practical software development and testing techniques.

---

## 3. Key Features

### 3.1 Interactive Countdown Timer

- Custom countdown duration.
- Minutes, hours and days selection.
- Minute and second input using MM.SS formatting.
- Start timer functionality.
- Pause and Resume functionality.
- Reset and Restart functionality.
- Numerical countdown display.
- Visual representation of countdown progress.
- Automatic countdown completion detection.
- Input validation for timer durations.
- Countdown preservation when navigating between application dialogues.
- Countdown calculations based on an elapsed-time deadline.

### 3.2 Interactive Sunflower

- Twenty-four individual sunflower petals.
- Progressive petal growth based on countdown completion.
- Full sunflower blossom when the countdown reaches zero.
- Solid and connected green flower stem.
- Two decorative green leaves.
- Terracotta-style flower pot.
- Decorative flower pot artwork.
- Interactive touch-based flower pot movement.
- Draggable flower pot within the garden landscape.
- Bouncing flower pot animation when the timer finishes.
- Restart functionality that stops the completion animation.

### 3.3 Dynamic Garden Environment

The garden environment responds to the actual local time of the user's device, independently of the selected countdown duration.

Environmental features include:

- Daytime landscape.
- Evening colour transitions.
- Nighttime landscape.
- Dynamically changing sky colours.
- Full circular sun.
- Full circular moon.
- Animated sun movement from left to right.
- Animated moon movement from left to right.
- Repeating 60-second celestial animation cycles.
- Randomly positioned stars.
- Approximately 145 nighttime stars.
- Randomly staggered star animations.
- Multicoloured star sparkles.
- Three-second star twinkling cycles.
- Decorative clouds.
- Rolling hills.
- Green grass.
- Decorative wildflowers.

The environmental animations operate independently of the countdown timer, allowing the garden to remain visually active when the timer is paused or inactive.

### 3.4 Audio and Notifications

TimeGarden incorporates audio feedback to complement its visual features.

- Instrumental guitar-style background music.
- Continuous background music looping.
- Music enable and disable functionality.
- Crossed-out music icon when music is disabled.
- Guitar-style completion alert.
- Repeating completion alert until Restart is pressed.
- Audio resource management.
- Expo-compatible audio implementation.
- Configuration for playback during iPhone silent mode.
- Shared audio assets for supported platforms.
- Locally bundled music and notification files.

The audio assets are synthesised instrumental and notification sounds bundled locally within the application.

Users should keep the application open to receive the intended completion alert.

### 3.5 User Interface and Navigation

The application incorporates a consistent, nature-inspired interface.

- Fixed application banner.
- Centred TimeGarden application title.
- Custom full-colour application logo.
- Fixed settings cog at the top-right of the banner.
- Floating Home navigation button.
- Draggable Home button.
- Home navigation from application dialogues.
- Music control icon.
- Help and Information icon.
- Scrollable Help and Information dialogue.
- Fixed Close button.
- Responsive timer input controls.
- Automatic numerical keypad dismissal when touching outside the input field.
- Preservation of entered timer durations.
- Accessible labels for interactive controls.

The Home button returns users to the main garden interface without intentionally resetting an active countdown, flower growth progress or music preferences.

### 3.6 Automatic Numerical Keypad Dismissal

The application includes an improved numerical input experience for smartphone users.

When entering a new timer duration:

1. The user selects the timer input field.
2. The numerical keypad appears.
3. The user enters the required duration.
4. Touching the landscape or another appropriate area outside the input field dismisses the keypad.
5. The newly entered duration remains displayed.
6. The user can start the timer without entering the duration again.

This feature improves usability by restoring the full application interface after numerical input.

### 3.7 Timer Control Colour Scheme

The timer controls use distinct colours to support visual recognition.

| Control | Colour |
|---|---|
| Start timer | Mint green |
| Resume | Mint green |
| Restart | Mint green |
| Pause | Yellow |
| Reset | Blue |
| Home | Blue |
| Application banner | Dark green |

### 3.8 Custom Application Branding

TimeGarden V34 introduces the approved full-colour application emblem.

The logo incorporates:

- Three inner circles in green, orange and blue.
- Three outer curved arrows in black, red and golden yellow.
- Circular movement representing continuity and progression.
- Glossy colour gradients.
- Clear separation between the arrowheads and inner circles.
- A modern and recognisable visual identity.

The approved emblem is incorporated into:

- The application banner.
- The application icon.
- The configured application launch screen.

The branding also establishes a consistent visual identity for future applications within the same development portfolio, including Fresh Ninja.

### 3.9 Help and Information

The application contains an integrated Help and Information dialogue that explains:

- The purpose of TimeGarden.
- How to configure a countdown.
- How to select minutes, hours or days.
- How to enter timer durations.
- How the sunflower grows.
- How to move the flower pot.
- How the environmental animations operate.
- How to enable and disable music.
- What happens when the countdown finishes.
- How to restart the application timer.

The information can be scrolled on smaller smartphone screens while the Close button remains accessible.

---

## 4. Intended Users

TimeGarden is intended for individuals who prefer an interactive and visually engaging approach to time management.

Potential users include:

- University students.
- School students.
- Individuals completing revision sessions.
- Professionals managing short tasks.
- Individuals completing household activities.
- Individuals managing cooking durations.
- Users managing personal reminders.
- Individuals who prefer visual representations of countdown progress.

The application's visual approach provides an alternative to conventional numerical countdown timers.

---

## 5. Technologies Used

| Technology | Purpose |
|---|---|
| React Native | Cross-platform application development |
| JavaScript | Application logic |
| JSX | User interface implementation |
| Expo | Application development and deployment environment |
| Expo SDK | Mobile development framework |
| Expo Go | Physical smartphone testing |
| Expo Audio | Cross-platform audio playback |
| React Native SVG | Scalable vector graphics |
| React Hooks | Functional component state management |
| Animated API | Interactive animations |
| PanResponder | Touch and drag interactions |
| Node.js | JavaScript development environment |
| npm | Dependency management |
| Visual Studio Code | Integrated development environment |
| Git | Version control |
| GitHub | Source code repository |

---

## 6. Application Architecture

TimeGarden uses React Native functional components rather than class-based components.

React Hooks support application state, lifecycle management, timer functionality, audio controls and interactive user interface behaviour.

The application separates countdown calculations and environmental calculations into supporting JavaScript modules.

### 6.1 Functional Implementation

- `useState` manages application state.
- `useEffect` manages lifecycle events and side effects.
- `useRef` maintains references and animation values.
- `Animated` supports visual movement.
- `PanResponder` supports draggable interface elements.
- `Keyboard.dismiss()` supports numerical keypad dismissal.
- `AppState` supports application lifecycle awareness.
- React Native SVG supports scalable garden illustrations.
- Expo Audio manages music and notification playback.

### 6.2 Functional Requirements

The application is designed to:

- Accept user-defined countdown durations.
- Calculate remaining countdown time.
- Display countdown progress numerically.
- Represent progress through sunflower growth.
- Support timer start, pause, resume and reset operations.
- Provide visual and audio feedback when the countdown finishes.
- Display environmental changes based on local device time.
- Support draggable interface elements.
- Provide accessible application instructions.
- Support navigation between application dialogues.

### 6.3 Non-Functional Requirements

The development process considers:

- Usability.
- Accessibility.
- Responsiveness.
- Maintainability.
- Cross-platform compatibility.
- Visual consistency.
- Performance.
- Reliability.
- User experience.

---

## 7. Project Structure

```text
TimeGarden_V34/
|
|-- assets/
|   |-- Application branding
|   |-- Banner logo
|   |-- Application icon
|   |-- Launch screen assets
|   |-- Background music
|   |-- Completion alert
|
|-- App.js
|-- app.json
|-- index.js
|-- package.json
|-- sky.cjs
|-- timer.cjs
|-- tests.cjs
|-- .gitignore
|-- README.md
```

### 7.1 File Responsibilities

| File | Responsibility |
|---|---|
| App.js | Main application interface, state, animations and interactions |
| app.json | Expo application configuration |
| index.js | Application entry point |
| package.json | Dependencies and project scripts |
| sky.cjs | Environmental and sky calculations |
| timer.cjs | Countdown duration and timer calculations |
| tests.cjs | Automated timer and sky tests |
| assets | Branding, graphical and audio resources |
| .gitignore | Excludes unnecessary local development files |
| README.md | Project documentation |

---

## 8. Installation and Setup

### 8.1 Prerequisites

- Visual Studio Code.
- Compatible Node.js installation.
- Node.js 22.13 or newer, as specified by the existing project setup.
- npm.
- Internet connection for dependency installation.
- Expo Go installed on the smartphone.
- An Expo Go version compatible with the project's Expo SDK.

### 8.2 Installation

Extract the project folder and open it in Visual Studio Code.

Ensure the terminal is located inside the project directory containing package.json.

Run the following commands:

```powershell
npm install
npx expo install --fix
npm test
npx expo-doctor
```

### 8.3 Run on Desktop and Smartphone

```powershell
npx expo start --tunnel --clear
```

Once the Expo development server has started:

- Press `w` to open the desktop browser.
- Scan the QR code using the iPhone camera.
- Select Open in Expo Go.
- Accept the installation of ngrok if requested.
- Allow the application to load.
- Press the music icon to enable audio playback.

### 8.4 Local Network Alternative

Connect the computer and smartphone to the same Wi-Fi network.

```powershell
npx expo start --host lan --clear
```

### 8.5 Desktop-Only Mode

```powershell
npx expo start --web --clear
```

### 8.6 Development Server Controls

| Command | Function |
|---|---|
| w | Open desktop browser |
| r | Reload application |
| m | Open developer menu |
| Ctrl + C | Stop development server |

### 8.7 Troubleshooting

If the terminal reports that package.json cannot be found, confirm that the terminal is located inside the correct application folder.

```powershell
Test-Path .\package.json
```

The expected result is:

```text
True
```

If necessary, navigate from the parent directory into the project folder:

```powershell
cd ".\TimeGarden_V34"
```

Do not repeat this command if the terminal is already inside the project folder.

If the application fails to load, try clearing the Expo cache:

```powershell
npx expo start --tunnel --clear
```

---

## 9. How to Use TimeGarden

1. Open the application.
2. Select minutes, hours or days.
3. Enter the required countdown duration.
4. Touch the landscape to dismiss the numerical keypad.
5. Press Start timer.
6. Observe the gradual growth of the sunflower.
7. Move the flower pot around the garden if desired.
8. Enable background music using the music icon.
9. Pause or resume the countdown when required.
10. Observe the fully blossomed sunflower when the timer reaches zero.
11. Observe the bouncing flower pot animation.
12. Listen to the completion alert.
13. Press Restart to stop the alert and prepare a new countdown.

### 9.1 Example Countdown Durations

| Input | Selected Unit | Countdown Duration |
|---|---|---|
| 0.05 | Minutes | 5 seconds |
| 0.30 | Minutes | 30 seconds |
| 1 | Minutes | 1 minute |
| 5.30 | Minutes | 5 minutes and 30 seconds |
| 10 | Minutes | 10 minutes |
| 30 | Minutes | 30 minutes |
| 1 | Hours | 1 hour |
| 2 | Hours | 2 hours |
| 1 | Days | 1 day |
| 2 | Days | 2 days |

For a short functionality test, select Minutes and enter `0.05`.

---

## 10. Developer Tools

The application includes development-specific functionality for Expo testing.

Where supported by the Expo development environment, the fixed settings cog provides access to native developer tools.

These may include:

- Application reload.
- Source code inspection.
- Performance monitoring.
- Element inspection.
- Fast Refresh.
- Development settings.

The unnecessary Expo floating tools button is hidden where supported.

If the Expo host continues to display its floating developer button, disable the Tools button through the Expo developer menu.

The project also retains the following development configuration option:

```powershell
$env:EXPO_NO_DEV_MENU="1"
npx expo start --tunnel --clear
```

Support for hiding the native overlay depends on the installed Expo version and development environment.

Native developer tools are not intended to be end-user functionality in production builds. Desktop and production environments use the application's own settings interface.

---

## 11. Development History

TimeGarden has undergone multiple iterative development stages, progressing from its initial conceptual design to Version 34.

| Development Area | Improvements |
|---|---|
| Initial concept | Nature-inspired visual time representation |
| Concept development | Conversion from a visual clock into an interactive countdown timer |
| Visual development | Sunflower, flower pot and garden landscape |
| Timer functionality | Countdown-based flower growth and duration controls |
| Environmental animation | Moving sun, moon and changing sky |
| Nighttime environment | Randomly positioned and twinkling stars |
| Audio development | Background music and completion alert |
| Interaction development | Draggable flower pot and animated completion |
| Interface improvements | Button colours and responsive layout |
| Accessibility improvements | Information dialogue and labelled controls |
| V28 | Music icon and scrollable Help dialogue |
| V29 | Cross-platform audio implementation improvements |
| V30 | Banner logo and settings integration |
| V31 | Sun, moon and nighttime star animations |
| V32 | Floating Home navigation and keypad dismissal |
| V33 | Developer tools integration and unwanted overlay management |
| V34 | Approved full-colour branding and updated application assets |

The timer and sky modules were reconstructed during development because earlier supporting files were unavailable. Replacement instrumental music and alert assets were also created.

The iterative development process focused on improving functionality, visual consistency, usability and cross-platform compatibility.

---

## 12. Testing and Verification

The application includes automated tests covering:

- Countdown duration calculations.
- Countdown time calculations.
- Environmental and sky calculations.

Three automated Node.js tests passed during V34 preparation. JSX syntax validation also reported no syntax diagnostics.

Run the automated tests using:

```powershell
npm test
```

Check dependency compatibility using:

```powershell
npx expo-doctor
```

### 12.1 Manual Testing Checklist

| Test | Status |
|---|---|
| Duration calculation | Passed - automated |
| Countdown calculation | Passed - automated |
| Sky calculation | Passed - automated |
| JSX syntax validation | Passed - static validation |
| Desktop application launch | Requires final verification |
| iPhone Expo Go launch | Requires final verification |
| Android application launch | Requires verification |
| Timer input validation | Requires manual verification |
| Start timer | Requires final verification |
| Pause and Resume | Requires final verification |
| Reset and Restart | Requires final verification |
| Progressive flower growth | Requires final verification |
| Flower pot dragging | Requires final verification |
| Completion bouncing animation | Requires final verification |
| Sun movement | Requires final verification |
| Moon movement | Requires final verification |
| Daytime environment | Requires final verification |
| Evening environment | Requires final verification |
| Nighttime environment | Requires final verification |
| Random star twinkling | Requires final verification |
| Background music | Requires cross-platform verification |
| Guitar completion alert | Requires cross-platform verification |
| Music mute control | Requires final verification |
| Floating Home navigation | Requires final verification |
| Settings navigation | Requires final verification |
| Help dialogue scrolling | Requires final verification |
| Fixed Close button | Requires final verification |
| Numerical keypad dismissal | Requires final verification |
| Timer duration retention | Requires final verification |
| Custom branding display | Requires final verification |
| Application icon | Requires final verification |
| Application launch screen | Requires final verification |

---

## 13. Current Limitations

- Full production builds have not yet been verified.
- Audio playback requires final testing across physical devices.
- Background completion alerts are not guaranteed when the application is closed or suspended.
- Expo Go developer tools may behave differently between SDK versions.
- Android compatibility requires physical device verification.
- Long-duration reminders require additional lifecycle and background testing.
- Installation requires access to npm dependencies.
- Additional accessibility testing is required.
- Further performance testing is required across different screen sizes and devices.

These limitations identify areas requiring further development and evaluation before commercial deployment.

---

## 14. Future Development

Potential future improvements include:

- Native background notifications.
- Persistent timer preferences.
- Multiple simultaneous countdown timers.
- Customisable flower designs.
- Additional garden environments.
- Adjustable music and alert volumes.
- Additional instrumental audio tracks.
- Custom notification sounds.
- Enhanced accessibility settings.
- Reduced-motion options.
- Improved landscape orientation support.
- Comprehensive automated user interface testing.
- Improved battery consumption.
- Additional language support.
- User-customisable application themes.
- Production deployment through the Apple App Store.
- Production deployment through Google Play.

---

## 15. Academic Context

| Academic Information | Details |
|---|---|
| Institution | Bath Spa University |
| Programme | BSc (Hons) Computing |
| Academic Level | Year 2 |
| Module | Smartphone Apps |
| Assessment | Assignment 2 - Projects Collection |
| Application | App 1 |
| Application Name | TimeGarden |
| Current Version | V34 |
| Development Environment | Visual Studio Code |
| Framework | React Native and Expo |
| Development Approach | Iterative development |

### 15.1 Intended Learning Outcomes

The project supports the following areas of academic and technical development.

#### Learning Outcome 1

Use integrated development environments and software development kits to develop and deploy applications across a range of devices.

TimeGarden demonstrates this through the use of Visual Studio Code, React Native, Expo, Expo Go and cross-platform application development.

#### Learning Outcome 2

Apply experience design, asset creation and user input techniques appropriate to smartphone applications.

TimeGarden demonstrates this through custom branding, interactive animations, touch-based controls, audio integration, responsive layouts and nature-inspired interface design.

#### Learning Outcome 3

Reduce complex application briefs into discrete design and technical development tasks.

TimeGarden demonstrates this through iterative development, modular functionality, version updates, individual feature implementation, testing and technical problem-solving.

---

## 16. Demonstration Video

The demonstration video will showcase:

- Application launch.
- Application branding.
- Countdown configuration.
- Numerical keypad dismissal.
- Progressive sunflower growth.
- Moving sun and moon.
- Daytime and nighttime environments.
- Randomly twinkling stars.
- Draggable flower pot.
- Floating Home button.
- Background music.
- Countdown completion alert.
- Bouncing flower pot animation.
- Help and Information dialogue.
- Settings functionality.

Demonstration video link: To be added following final application testing.

---

## 17. Technical Resources

Official technical documentation used as reference resources:

- React Native: https://reactnative.dev/
- Expo: https://docs.expo.dev/
- Expo Audio: https://docs.expo.dev/versions/latest/sdk/audio/
- React: https://react.dev/
- Node.js: https://nodejs.org/docs/latest/api/
- React Native SVG: https://github.com/software-mansion/react-native-svg
- Git: https://git-scm.com/doc
- GitHub: https://docs.github.com/
- Visual Studio Code: https://code.visualstudio.com/docs

---

# TimeGarden V34

**Watch your time grow.**

An interactive, nature-inspired approach to countdown timers, mobile experience design and creative application development.