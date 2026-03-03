## Book Upload Form - Visual Structure

```
┌─────────────────────────────────────────────────────────────────┐
│                     Add a new book                              │
│          Upload a PDF to generate your interactive interview    │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│  ┌─────────────────────────────────────────────────────────────┐ │
│  │ Book PDF File                                               │ │
│  ├─────────────────────────────────────────────────────────────┤ │
│  │        ┌──────┐                                             │ │
│  │        │ ⬆️   │                                             │ │
│  │        └──────┘                                             │ │
│  │   📄 Click to upload PDF                                    │ │
│  │   PDF file (max 50MB)                                       │ │
│  │                                                             │ │
│  └─────────────────────────────────────────────────────────────┘ │
│                                                                     │
│  ┌─────────────────────────────────────────────────────────────┐ │
│  │ Cover Image (Optional)                                      │ │
│  ├─────────────────────────────────────────────────────────────┤ │
│  │        ┌──────┐                                             │ │
│  │        │ 🖼️   │                                             │ │
│  │        └──────┘                                             │ │
│  │  🖼️ Click to upload cover image                             │ │
│  │  Leave empty to auto-generate from PDF                      │ │
│  │                                                             │ │
│  └─────────────────────────────────────────────────────────────┘ │
│                                                                     │
│  ┌─────────────────────────────────────────────────────────────┐ │
│  │ Title                                                       │ │
│  ├─────────────────────────────────────────────────────────────┤ │
│  │ [ex: Rich Dad Poor Dad............................]        │ │
│  └─────────────────────────────────────────────────────────────┘ │
│                                                                     │
│  ┌─────────────────────────────────────────────────────────────┐ │
│  │ Author Name                                                 │ │
│  ├─────────────────────────────────────────────────────────────┤ │
│  │ [ex: Robert Kiyosaki...........................]           │ │
│  └─────────────────────────────────────────────────────────────┘ │
│                                                                     │
│  ┌─────────────────────────────────────────────────────────────┐ │
│  │ Choose Assistant Voice                                      │ │
│  │                                                             │ │
│  │ Male Voices                                                 │ │
│  │ ┌──────────────────┐ ┌──────────────────┐ ┌────────────────┐│
│  │ │ Dave             │ │ Daniel           │ │ Chris          ││
│  │ │ Young male,      │ │ Middle-aged male │ │ Male, casual & ││
│  │ │ British-Essex    │ │ British, auth.   │ │ easy-going     ││
│  │ └──────────────────┘ └──────────────────┘ └────────────────┘│
│  │                                                             │ │
│  │ Female Voices                                               │ │
│  │ ┌──────────────────┐ ┌──────────────────┐ ┌────────────────┐│
│  │ │ Rachel (✓)       │ │ Sarah            │ │ [hidden]       ││
│  │ │ Young female,    │ │ Young female,    │ │                ││
│  │ │ American, calm   │ │ American, soft   │ │                ││
│  │ └──────────────────┘ └──────────────────┘ └────────────────┘│
│  │                                                             │ │
│  └─────────────────────────────────────────────────────────────┘ │
│                                                                     │
│  ┌─────────────────────────────────────────────────────────────┐ │
│  │           🟤 Begin Synthesis                                │ │
│  └─────────────────────────────────────────────────────────────┘ │
│                                                                     │
└─────────────────────────────────────────────────────────────────┘

[When Submitting]

┌──────────────────────────────┐
│   Processing your book...    │
│     ⏳ (spinning loader)     │
│                              │
│ ✓ Extracting content...      │
│ ✓ Generating cover...        │
│ ✓ Preparing synthesis...     │
└──────────────────────────────┘
```

## Key Features:

✅ **Responsive Design**
- Mobile: Single column layout
- Tablet: 2-3 column layout for voice cards
- Desktop: Full 3-column layout

✅ **Interactive Elements**
- Drag-and-drop file upload support
- Hover states on all buttons and cards
- Focus states on input fields
- Visual feedback for file selection

✅ **Validation & Error Handling**
- Real-time form validation with Zod
- Error messages displayed below fields
- Required field indicators
- File type validation (PDF, images only)

✅ **Accessibility**
- Semantic HTML structure
- Radio inputs with labels
- ARIA-friendly form layout
- Keyboard navigation support

✅ **Styling**
- Warm literary aesthetic with cream/beige tones
- Brown accent color (#663820)
- Soft shadows for depth
- Serif typography for headings (IBM Plex Serif)
- Consistent spacing and alignment
