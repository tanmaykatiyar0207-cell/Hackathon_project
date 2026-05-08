## 1. Product Overview
LandMark AI is a civic-tech web app that helps Karnataka farmers understand and verify Pahani (RTC) land records using AI-powered extraction, explanation, and issue detection.
- It simplifies legal land details into farmer-friendly English and Kannada while surfacing likely document mistakes.
- It reduces confusion, speeds correction workflows, and improves confidence before approaching revenue offices.

## 2. Core Features
### 2.1 User Roles (if applicable)
No role split is needed for MVP; the app is public and does not require authentication.

### 2.2 Feature Module
1. **Home page**: brand header, upload box, supported file hints (JPG/PNG/PDF), demo mode trigger, recent scans list.
2. **Results page**: parsed table, bilingual explanation, issue cards by severity, correction letters with PDF download.

### 2.3 Page Details
| Page Name | Module Name | Feature description |
|-----------|-------------|---------------------|
| Home page | Upload panel | Drag/drop or browse file upload with validation for image/PDF formats |
| Home page | Demo mode | Loads prefilled mock Pahani output for live hackathon demonstration |
| Home page | Recent scans | Displays latest five scan summaries from Supabase `scan_history` |
| Results page | Document Summary | Shows extracted fields in a structured table |
| Results page | Plain Language Explanation | English and Kannada explanations shown side-by-side |
| Results page | Issues Found | Color-coded cards for HIGH/MEDIUM/LOW issues and no-issue state |
| Results page | Correction Letters | One formal letter per HIGH/MEDIUM issue with PDF download action |
| Results page | Error handling | Graceful fallback message for unreadable documents |

## 3. Core Process
User enters the homepage, uploads a Pahani file or starts demo mode, and the backend processes the document through four sequential AI agents. The app then renders structured results and stores scan history for quick recall.

```mermaid
flowchart TD
  A["User Opens Home Page"] --> B{"Upload File Or Demo Mode"}
  B -->|Upload| C["Frontend Sends Multipart Request"]
  B -->|Demo| D["Load Mock Parsed Result"]
  C --> E["Backend Validates File Type"]
  E --> F["Agent 1 Parser Extracts JSON"]
  F --> G["Agent 2 Explainer Generates EN + KN"]
  G --> H["Agent 3 Error Detector Flags Issues"]
  H --> I["Agent 4 Action Agent Drafts Letters"]
  I --> J["Persist Scan To Supabase"]
  D --> K["Render Results UI"]
  J --> K["Render Results UI"]
  K --> L["User Downloads Correction PDF"]
```

## 4. User Interface Design
### 4.1 Design Style
- Primary color: deep green (`#166534`) to reflect agriculture and trust.
- Secondary color: warm saffron accent (`#d97706`) for civic/official emphasis.
- Button style: rounded medium corners, strong contrast, subtle shadow and hover lift.
- Font system: elegant Kannada-capable sans pair for readability (Noto Sans + Noto Sans Kannada).
- Layout style: desktop-first, spacious card layout with clear hierarchy and tabbed results sections.
- Icon style: clean line icons for upload, scan status, warning levels, and download actions.

### 4.2 Page Design Overview
| Page Name | Module Name | UI Elements |
|-----------|-------------|-------------|
| Home page | Hero + upload | White cards on soft tinted background, clear CTA, file constraints, progress indicator |
| Home page | Recent scans list | Compact table/cards with owner, survey, village, issue count, timestamp |
| Results page | Summary table | Responsive table with field labels in English plus Kannada hints where helpful |
| Results page | Explanation panel | Two-column bilingual content with consistent spacing and contrast |
| Results page | Issues panel | Severity chips and contextual descriptions with red/yellow/green visual states |
| Results page | Letters panel | Letter preview cards, print-friendly typography, PDF download buttons |

### 4.3 Responsiveness
Desktop-first layout with adaptive breakpoints for tablet and mobile. On small screens, bilingual columns stack vertically and cards use single-column flow with touch-friendly targets.
