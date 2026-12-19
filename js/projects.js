/*
 * PROJECT DATA — the only place you need to edit to add, remove or reorder projects.
 *
 * Fields:
 *   title            (string)   Project name.
 *   description      (string)   One or two sentences, shown on the card.
 *   longDescription  (string)   Optional. Fuller write-up shown in the modal. Blank lines (\n\n) make paragraphs.
 *   tags             (string[]) Tech / topics. These automatically become the filter chips.
 *   image            (string)   Path to a screenshot, e.g. "assets/images/my-app.png" (ideal ratio 16:10, 800x500).
 *   imageAlt         (string)   Describes the image for screen readers.
 *   imagePosition    (string)   Optional. Which part of the image to keep when it is cropped, e.g. "left center" or "top".
 *   liveUrl          (string)   Optional. Live demo link. Leave "" or remove to hide the "Live" button.
 *   codeUrl          (string)   Optional. Source code link. Leave "" or remove to hide the "Code" button.
 *   featured         (boolean)  true = badge + larger card on wide screens.
 *
 * To add a project, copy one of the objects below, paste it inside the brackets and edit the values.
 */
const PROJECTS = [
  {
    // Real project: https://github.com/iliasadeghi/studyhub
    title: "StudyHub",
    description:
      "A calm, modern organizer for high school students and teachers: tasks, priorities, calendar, class notes and real-time messaging.",
    longDescription:
      "Students track assignments, see what to do first with a smart priority score, read class notes and message their teachers in real time. Teachers run classes with join codes, share notes, hold office hours and answer students.\n\nBuilt with React 18, TypeScript and Vite on Vercel, with Supabase for Postgres, authentication, Row Level Security and real-time chat. Includes list, Kanban and Eisenhower task views with drag-and-drop, month and week calendars, a Markdown notes editor, a school admin dashboard with an audit log, a command palette, and light and dark themes.",
    tags: ["TypeScript", "React", "Supabase", "Web"],
    image: "assets/images/studyhub.jpg",
    imagePosition: "left center",
    imageAlt: "Screenshot of the StudyHub sign-in page: \"Your classes, tasks and teachers, in one calm place.\"",
    liveUrl: "https://studyhub-iota-seven.vercel.app",
    codeUrl: "https://github.com/iliasadeghi/studyhub",
    featured: true
  },
  {
    // Real project: https://github.com/iliasadeghi/pitchiq
    title: "PitchIQ",
    description:
      "A competitive soccer quiz experience where fans duel head-to-head, with a playable timed duel, leaderboard, ranked divisions and a Weekly Cup.",
    longDescription:
      "Landing page for PitchIQ, a concept app where fans duel each other on players, teams, cups and legendary matches. It includes a playable head-to-head duel against a simulated rival: pick a category, then answer five timed questions, scoring for accuracy and speed, with keyboard controls and a relaxed mode that turns the timer off. Around it sit a live results ticker, a leaderboard with Global, This week and Friends tabs, ranked divisions and badges, and a Weekly Cup with a countdown and bracket.\n\nBuilt with React 18, TypeScript (strict mode), Vite, Tailwind CSS and Framer Motion, with accessibility linting. A GitHub Actions workflow builds and deploys it to GitHub Pages on every push.",
    tags: ["TypeScript", "React", "Tailwind", "Web"],
    image: "assets/images/pitchiq.jpg",
    imageAlt: "Screenshot of the PitchIQ page: \"Prove your ball knowledge.\" beside a live ranked duel scoreboard",
    liveUrl: "https://pitchiq-eta-drab.vercel.app",
    codeUrl: "https://github.com/iliasadeghi/pitchiq",
    featured: false
  },
  {
    // Real project: https://github.com/iliasadeghi/pocketwise-landing
    title: "Pocketwise",
    description:
      "A responsive landing page for a concept budgeting app that turns student loans, pay and rent into one weekly safe-to-spend number.",
    longDescription:
      "A static, frontend-only landing page for Pocketwise, a concept budgeting app for university students. It covers features, how it works, pricing tiers and an FAQ, with a waitlist form that validates the email and shows loading, success and error states.\n\nBuilt with React, TypeScript, Vite, Tailwind CSS and Framer Motion. All copy lives in one content file, colours are CSS-variable design tokens with light and dark themes, and the phone and app-window mockups are built from markup rather than images.",
    tags: ["TypeScript", "React", "Tailwind", "Web"],
    image: "assets/images/pocketwise.jpg",
    imageAlt: "Screenshot of the Pocketwise landing page: \"Know exactly what you can spend this week.\" beside a phone showing a weekly budget",
    liveUrl: "https://pocketwise-landing-rouge.vercel.app",
    codeUrl: "https://github.com/iliasadeghi/pocketwise-landing",
    featured: false
  },
  {
    // Real project: https://github.com/iliasadeghi/MatrixSteps
    title: "MatrixSteps",
    description:
      "A step-by-step linear algebra solver that explains every row operation the way a tutor would, using exact fractions instead of rounded decimals.",
    longDescription:
      "Enter a matrix, pick an operation and MatrixSteps shows every step with a short explanation: row reduction to REF and RREF (including augmented systems with a one, infinitely many or no solution verdict), determinants, eigenvalues and eigenvectors with a diagonalizability check, inverses, rank with bases for Col A and Row A, and null spaces. All arithmetic is exact.\n\nBuilt with Python, FastAPI and SymPy, with a plain HTML, CSS and JavaScript front end that renders the maths with KaTeX. A pytest suite checks every answer against SymPy and NumPy, and it ships as a Windows .exe built with PyInstaller.",
    tags: ["Python", "FastAPI", "Web"],
    image: "assets/images/matrixsteps.jpg",
    imagePosition: "left top",
    imageAlt: "Screenshot of MatrixSteps: a 3 by 4 augmented matrix entered for Gauss-Jordan row reduction, with the Answer panel below",
    codeUrl: "https://github.com/iliasadeghi/MatrixSteps",
    featured: false
  },
  {
    // Real project: https://github.com/iliasadeghi/UnitConverter
    title: "Unit Converter",
    description:
      "A desktop unit converter for Windows covering 13 categories, including live currency rates, with history, favourites and light and dark themes.",
    longDescription:
      "Converts length, mass, temperature, volume, area, speed, time, digital storage, energy, pressure, angle, fuel economy and currency. Exchange rates download in the background and are cached, so it keeps working offline. It has a dashboard with Quick Convert and statistics, a searchable history with CSV export, one-click favourites, and settings for theme, accent colour, scaling and number formatting.\n\nBuilt with Python and CustomTkinter. The conversion logic is kept apart from the UI and covered by pytest, and a build script runs the tests before packaging a single-file .exe with PyInstaller.",
    tags: ["Python", "Desktop"],
    image: "assets/images/unit-converter.jpg",
    imagePosition: "left top",
    imageAlt: "Screenshot of the Unit Converter dashboard: a Quick Convert card turning 1 metre into 3.2808 feet, beside category cards",
    codeUrl: "https://github.com/iliasadeghi/UnitConverter",
    featured: false
  },
  {
    // Real project: https://github.com/iliasadeghi/spin-wheel
    title: "Spin Wheel",
    description:
      "A random name picker for Windows with a smooth animated wheel, saved lists, spin history and a dashboard of winners.",
    longDescription:
      "Spin with the button, by clicking the centre of the wheel or with the Space bar. The winner pops up with confetti and the option to remove them, keep them or spin again. Names live in multiple saved lists that can be imported and exported, every spin is recorded with search and CSV export, and the dashboard charts wins per name.\n\nBuilt with Python and CustomTkinter, with an anti-aliased wheel, eased spin animation and generated sound effects. Settings cover theme, accent colour, six wheel palettes, spin duration and after-win behaviour, and it ships as a Windows .exe built with PyInstaller.",
    tags: ["Python", "Desktop"],
    image: "assets/images/spin-wheel.jpg",
    imagePosition: "left center",
    imageAlt: "Screenshot of Spin Wheel in dark mode: a colourful wheel of eight names beside the active list and a Spin button",
    codeUrl: "https://github.com/iliasadeghi/spin-wheel",
    featured: false
  }
];
