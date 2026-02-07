# Product Requirements Document (PRD): Bhasha Bridge

## 1. Project Overview
**Bhasha Bridge** is an AI-powered multilingual platform designed to bridge communication gaps across India's diverse linguistic landscape. It focuses on high-accuracy, culturally aware translation and speech interaction for education, public services, and emergency situations.

---

## 2. Terminology & Core Concepts
- **Code-Mix Intelligence**: The ability to preserve technical, medical, or cultural terms (e.g., "Server", "Ambulance") during translation to maintain clarity and natural language flow.
- **Multi-Modal Fusion**: Combining different input types (Voice + Text or Image + Voice) to perform complex queries.
- **Accent Normalization**: Ensuring speech recognition and synthesis are optimized for regional Indian accents.

---

## 3. Core Features

### 3.1 Text & Speech Translator
- **Input Methods**: Real-time microphone input, text entry, and file uploads (PDF, Audio, Video).
- **Target Languages**: Primary focus on major Indian languages (Hindi, Kannada, Tamil, Telugu, Malayalam, Marathi, Bengali, Gujarati, Punjabi).
- **Key Capabilities**: 
    - Instant translation with high-fidelity output.
    - One-tap audio playback.
    - Copy, Download, and Clear functionalities.

### 3.2 Live Conversation Mode
- **Interface**: Split-screen UI designed for two-way communication between speakers of different languages.
- **Workflow**: Speaker A speaks -> Translation appears for Speaker B -> Speaker B responds -> Translation appears for Speaker A.
- **Aesthetics**: Active panel highlighting and smooth transitions.

### 3.3 Education & Lecture Translation
- **Purpose**: Translating bulk educational content.
- **Functionality**: Process transcripts from uploaded lectures (video/audio) or textbooks (PDF).
- **Output**: Generates a synchronized translated transcript with audio playback support.

### 3.4 Language Learning Coach (AI Tutor)
- **Guided Learning**: Users select a target language and a known language.
- **Interaction**: 
    - Tap to speak a phrase.
    - AI provides the translation.
    - User practices pronunciation.
- **AI Assessment**: Uses Levenshtein-based scoring to provide an accuracy score (0-100%) for the user's attempt.

### 3.5 Multi-Modal Input Fusion
- **Voice + Text Hybrid**: Allows users to start a sentence via voice and finish it by typing (or vice-versa).
- **Image + Voice Intelligence**: 
    - Upload an image (prescription, bill, map).
    - Ask a voice query about the image context.
    - AI analyzes the image (OCR/Vision) and provides a localized audio-visual response.

### 3.6 Emergency SOS (Local Broadcast)
- **Emergency Priority**: Fast, localized broadcast for critical situations.
- **Categories**: General Help, Medical/Health, Police/Security, Disaster/Survival.
- **Localization**: One-tap target language selection for pre-configured emergency phrases.
- **Alert System**: High-urgency pulse animation and audio alerts.

---

## 4. User Experience & Design System
- **Aesthetics**: Premium Glassmorphism UI with vibrant gradients and smooth micro-animations.
- **Theme Support**: Persistent Dark and Light modes using system-level tokens.
- **Responsiveness**: Mobile-first design for "on-the-go" usage (e.g., for travelers or emergency responders).
- **Navigation**: Clean sidebar/navbar-based routing with immediate state preservation.

---

## 5. Technical Requirements
- **Frontend**: Vanilla JavaScript, Semantic HTML5, CSS3 with rich animations.
- **APIs**:
    - **Translation**: MyMemory Translation API (or similar localized engines).
    - **Speech**: Web Speech API (Recognition & Synthesis).
    - **Vision**: Simulated OCR models for Image-Voice analysis.
- **Architecture**: Single Page Application (SPA) structure with view-management.
- **Persistence**: `localStorage` used for theme, site language, and user preferences.

---

## 6. Recent Scope Adjustments
- **Automated Domain Handling**: Manual "Domain Selection" (General/Medical/Edu) has been removed. The AI now contextually handles domains automatically.
- **Simplified Multi-Modal**: The "Image + Text" hybrid has been deprecated in favor of a more intuitive "Image + Voice" interaction.
- **Feature Optimization**: Visual AR Mode has been removed to maintain focus on high-fidelity text/audio translation.
