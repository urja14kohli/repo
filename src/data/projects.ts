// All project content lives here. The home grid and every project page render from this array.
// To add a project: put its media in public/projects/<slug>/ and add one object below.
// Any string that starts with "TODO:" renders as a visible placeholder on the site.

export type Figure = { src: string; caption?: string }
export type Video = { src: string; poster?: string; caption?: string }

/** A page section: short paragraphs, then bullets, then optional figures (diagrams, charts). */
export type Section = {
  text?: string[]
  bullets?: string[]
  figures?: Figure[]
}

export type Links = {
  github?: string
  report?: string
  demo?: string
  paper?: string
  /** Any other link, e.g. Devpost or a live site. */
  extra?: { label: string; href: string }[]
}

export type Project = {
  slug: string
  title: string
  tagline: string
  /** Short label shown above the title, e.g. "Research" or "Robotics". */
  kind?: string
  coverImage?: string
  tags?: string[]
  role?: string
  team?: string
  timeline?: string
  overview?: Section
  approach?: Section
  implementation?: Section
  results?: string[]
  challenges?: Section
  learnings?: Section
  videos?: Video[]
  images?: Figure[]
  links?: Links
}

const p = (slug: string, file: string) => `${import.meta.env.BASE_URL}projects/${slug}/${file}`

export const projects: Project[] = [
  // ---------------------------------------------------------------- Zipper Robot
  {
    slug: 'zipper-robot',
    title: 'Zipper Robot: Human Motions',
    tagline:
      'Tracking how the arms move while someone puts on or takes off a top, when the garment hides the very joints we want to measure.',
    kind: 'Research',
    coverImage: p('zipper-robot', 'all-trials.jpg'),
    tags: ['OptiTrack', 'OpenCap', 'IMUs', 'OpenSim', 'Python'],
    role: 'TODO: describe your part of the project (the slides do not say who did what)',
    team: 'Urja Kohli, Vivian Sattler, Jiashu Zhou',
    timeline: 'Fall 2026 · CHARM Lab, Stanford',
    overview: {
      text: [
        'The goal is to understand how people move when donning and doffing clothing, so that the motion can inform where zippers are placed in garment design.',
        'There are few datasets of this motion, so we recorded our own. The catch: traditional motion capture relies on visible markers, and clothing hides them during exactly these movements.',
      ],
      bullets: [
        'An existing dataset (ROSELab / NGU action recognition, recorded with Kinect depth cameras) could not be imported into OpenSim, which pushed us to record with better tracking.',
      ],
      figures: [
        { src: p('zipper-robot', 'rose-dataset-opensim.jpg'), caption: 'Trying the ROSELab jacket donning data in OpenSim' },
      ],
    },
    approach: {
      text: [
        'We compared capture methods on how well they survive occlusion by clothing, tested three of them, and iterated on the garment itself until the cameras could see the markers.',
      ],
      bullets: [
        'Passive markers (OptiTrack): reliable and available at SRC, but occluded by clothing.',
        'Markerless video (OpenCap, smartphones): easy setup with no suit and a fully integrated pipeline, but unreliable under occlusion and tuned for the lower limbs.',
        'IMU sensors: not affected by occlusion, but they drift and must be matched to the skeleton in post-processing.',
        'Also considered: active markers, an Xsens IMU suit, and the YSuit (a fabric suit that measures skin stretch with capacitors).',
        'Measured angles: shoulder elevation, elbow flexion and trunk lean.',
      ],
      figures: [
        { src: p('zipper-robot', 'measured-angles.png'), caption: 'The three angles we measure' },
        { src: p('zipper-robot', 'opencap-camera-layout.jpg'), caption: 'OpenCap: three-smartphone camera layout' },
      ],
    },
    implementation: {
      text: [
        'OpenCap: we recorded jacket, hoodie and long-sleeved shirt donning and doffing, sitting and standing, with three smartphones and no suit. OpenCap reconstructs an OpenSim skeleton from the video.',
        'OptiTrack: 13 cameras in the SRC dance studio track 25 reflective markers on the upper body. Motive turns the markers into a skeleton, and from it we compute shoulder, elbow and trunk angles.',
        'Garments: four setups to keep the markers visible.',
      ],
      bullets: [
        '1. Knitted mesh shirt: markers snag on the knit, wrists hidden.',
        '2. Wide-mesh jacket: no snagging, but wrists still hidden.',
        '3. Tulle top: see-through, but catches on Velcro.',
        '4. Tulle top over a taped suit: see-through and slides on freely.',
        'IMUs: 4 sensors, one on each upper arm and forearm, recorded at the same time as OptiTrack. They measure their own rotation, so they keep working inside a sleeve.',
        'Relabeling: we name the points Motive saw but never labeled. Check (drop labels that disagree with the body model), extend (name points that continue a marker’s path where the skeleton expects it), and run both ways in time starting from the head, pelvis and hands.',
      ],
      figures: [
        { src: p('zipper-robot', 'optitrack-suit.jpg'), caption: 'OptiTrack marker suit' },
        { src: p('zipper-robot', 'garment-1-knit-mesh.jpg'), caption: 'Setup 1: knitted mesh shirt' },
        { src: p('zipper-robot', 'garment-2-mesh-jacket.jpg'), caption: 'Setup 2: wide-mesh jacket' },
        { src: p('zipper-robot', 'garment-3-tulle-top.jpg'), caption: 'Setup 3: tulle top' },
        { src: p('zipper-robot', 'garment-4-tulle-taped.jpg'), caption: 'Setup 4: tulle top over a taped suit' },
        { src: p('zipper-robot', 'imu-placement.png'), caption: 'Marker and IMU placement on the arms' },
      ],
    },
    videos: [
      {
        src: p('zipper-robot', 'opencap-vs-optitrack.mp4'),
        poster: p('zipper-robot', 'opencap-vs-optitrack.jpg'),
        caption: 'Standing doff, OptiTrack and OpenCap recorded together',
      },
      { src: p('zipper-robot', 'standing-don-3.mp4'), poster: p('zipper-robot', 'standing-don-3.jpg'), caption: 'Standing don, tulle top: three trials side by side' },
      { src: p('zipper-robot', 'standing-doff-3.mp4'), poster: p('zipper-robot', 'standing-doff-3.jpg'), caption: 'Standing doff, tulle top: three trials side by side' },
      { src: p('zipper-robot', 'sitting-don-3.mp4'), poster: p('zipper-robot', 'sitting-don-3.jpg'), caption: 'Sitting don, tulle top: three trials side by side' },
      { src: p('zipper-robot', 'sitting-doff-3.mp4'), poster: p('zipper-robot', 'sitting-doff-3.jpg'), caption: 'Sitting doff, tulle top: three trials side by side' },
      { src: p('zipper-robot', 'standing-don-trial.mp4'), poster: p('zipper-robot', 'standing-don-trial.jpg'), caption: 'Standing don, one trial: skeleton and joint angles' },
      { src: p('zipper-robot', 'standing-doff-trial.mp4'), poster: p('zipper-robot', 'standing-doff-trial.jpg'), caption: 'Standing doff, one trial: skeleton and joint angles' },
      { src: p('zipper-robot', 'sitting-don-trial.mp4'), poster: p('zipper-robot', 'sitting-don-trial.jpg'), caption: 'Sitting don, one trial: skeleton and joint angles' },
      { src: p('zipper-robot', 'sitting-doff-trial.mp4'), poster: p('zipper-robot', 'sitting-doff-trial.jpg'), caption: 'Sitting doff, one trial: skeleton and joint angles' },
    ],
    images: [
      { src: p('zipper-robot', 'all-trials.gif'), caption: 'All four tasks, every trial tracked from start to finish' },
      { src: p('zipper-robot', 'opencap-skeleton.jpg'), caption: 'OpenCap: reconstructed skeleton and phone views' },
      { src: p('zipper-robot', 'wrist-visibility.png'), caption: 'Wrist and hand markers visible (% of the time), garment setups 1 to 4' },
      { src: p('zipper-robot', 'imus.jpg'), caption: 'The IMUs' },
      { src: p('zipper-robot', 'imu-vs-optitrack.png'), caption: 'Elbow bend in one donning trial: OptiTrack vs IMU, grey where wrist markers are hidden' },
      { src: p('zipper-robot', 'relabeling.jpg'), caption: 'Relabeling: straight from Motive vs after relabeling' },
      { src: p('zipper-robot', 'hidden-marker-gap.jpg'), caption: 'A hidden marker: the export file vs Motive’s skeleton' },
    ],
    results: [
      'OpenCap follows the movement, but its arm angles are about 25° to 30° off, so OptiTrack is the reference.',
      'With the tulle top over a taped suit, the wrists stay visible most of the time (85% vs 55% with the knitted mesh shirt).',
      'All four tasks: every trial is tracked from start to finish, and trials of the same task follow nearly the same movement.',
      'Sitting take-off: with the mesh jacket most trials lost the skeleton; with tulle all three are tracked. The elbow varies more from trial to trial than the shoulder.',
      'IMUs can fill the moments when the cameras lose the wrists, but drift over longer stretches, so they work best together with OptiTrack.',
      'Relabeling (Nov 5 sitting doff): time until the first marker is named 6.4 s → 0 s; marker-frames named 39% → 61%; markers named at 6 s 0 → 17. Labels kept: 92% right, 2% wrong, the rest left blank.',
      'Hidden markers today: a 25.6 cm marker jump after a 0.5 s gap, a typical skeleton miss of 3–5 cm, 37+ cm for the worst 1 in 10 long gaps, and a 60 cm miss after 11 s.',
      'Held-out tests: a trained gap fill beats cubic on long gaps (5.0 → 3.6 cm, better in 7 of 7 trials); Motive’s skeleton beats OpenCap as a live guess (8.6 vs 12.4 cm); skipping unsure labels gives 97% right on the names kept.',
    ],
    challenges: {
      bullets: [
        'Markers snag on knit fabric and disappear when the hands go inside the sleeves.',
        'Motive waits for the whole skeleton to fit before it labels anything.',
        'During a gap the file goes blank, the skeleton guesses from the visible markers without looking ahead, then snaps back: a few cm after short gaps, up to 60 cm after long ones.',
        'OpenCap is complete but 4–12 cm off and noisy; it only beats holding still after about 1 s.',
      ],
    },
    learnings: {
      text: [
        'Marker-based motion capture works well with sheer garments: tulle is a thin, open net, so the cameras’ light passes through to the markers even inside the sleeve.',
        'Recorded data has both ends of every gap, so gaps should be filled afterwards rather than guessed along the way.',
      ],
      bullets: [
        'Next: 3+ markers per arm segment; calibrate OpenCap per posture (10 s each, sitting ≠ standing).',
        'Next: cubic fill under 0.6 s and the trained fill above; flag skeleton jumps; leave unsure names blank.',
        'Next: score Motive’s fill on hidden markers; more participants and trials.',
        'The setup extends to custom garments, including unconventional zipper placement, and external subjects. Collaboration with Prof. Sung (UPenn) and Prof. Kramer-Bottiglio (Princeton) to use the YSuit.',
      ],
    },
    links: {
      github: 'https://github.com/urja14kohli/zipperbot',
    },
  },

  // ---------------------------------------------------------------- Pawnzi Scheme
  {
    slug: 'pawnzi-scheme',
    title: 'Pawnzi Scheme, starring Pawn Malone',
    tagline:
      'A two-armed robot chess hustler that moves real pieces, trash-talks your blunders, and lets you play a real board by voice alone.',
    kind: 'Robotics',
    coverImage: p('pawnzi-scheme', 'checkmate.jpg'),
    tags: ['Robot arms', 'Rust', 'Python', 'MuJoCo', 'Claude', 'Stockfish'],
    role: 'TODO: describe your part of the project',
    team: 'Team of 3',
    timeline: 'Cal Hacks 13.0',
    overview: {
      text: [
        'Every big city park has a chess hustler at a stone table with a clock, a stack of bills and running commentary on your mistakes. We built that guy: a robot that sits across a real board, moves real pieces and slaps the clock.',
        'Then the problem changed the project. If the robot already has hands, it can be your hands. Many people who grew up playing chess can no longer pick up the pieces because of injury, arthritis, a stroke or ALS. So Pawn Malone got a voice mode: say your move and the arm plays it.',
      ],
      bullets: [
        'Problem hunt: we asked 13 people at a Stanford robotics center, students and organisers at Cal Hacks, and sponsors. Every big feature came from someone we talked to.',
        'One problem, two players, nobody to play with: chess players who can’t move the pieces, and lonely or beginner players.',
      ],
    },
    approach: {
      text: [
        'Fourteen programs in Python, Rust and TypeScript talk over one versioned message bus on ZeroMQ. Every interface was written down first in a contracts package (v1.1.0), so the team could build in parallel.',
        'Claude is walled off on purpose: it talks and understands, while deterministic code decides and moves.',
      ],
      bullets: [
        'Hustle mode: you against Pawn Malone, with play money, odds on the clock and a sealed prediction of your next move (a salted cryptographic commitment shown as a face-down card).',
        'Hands mode: you play both sides, or two people play each other, and the robot is everyone’s hands.',
        'Voice mode (both modes): Cartesia transcribes, Claude proposes exactly one move, the rules engine accepts it only if it is exactly one legal move, you confirm by voice or tap, and the arm moves it through the same safety guard.',
        'Claude’s four jobs: pick a verified mate-in-2 from the Lichess puzzle database, write live lines through a strict filter, explain the solution, and understand loose voice phrasing. It never chooses moves, reads the board, decides legality or commands an arm.',
      ],
    },
    implementation: {
      bullets: [
        'Safety tier first: the guard is the only program allowed to command an arm. It owns speed and reach caps, the freeze and the interlock; drivers are disabled by default.',
        'Two independent hand watchers (a RealSense depth camera over the board and MediaPipe hand tracking on a side camera); either one alone freezes both arms. Plus a foot-pedal freeze.',
        'The arm wakes only after 750 ms with both watchers clear and every heartbeat fresh, judged on the receiver’s clock.',
        'moonshark: our chess engine, a Rust port of moonfish on cozy-chess. Its rules core is the only source of chess legality.',
        'Engine host runs moonshark and Stockfish 19 over UCI, referees every move with a quality grade and streams live analysis.',
        'Perception: an overhead camera registers the board from ArUco tags, reads squares, piece colours and the clock lever, and says “unknown” instead of guessing.',
        'Voice and face: Cartesia speech with lip timing sent to an animated face on a tablet.',
        'Simulation first: a MuJoCo digital twin of the whole table, and a pick-and-place policy for the big arm trained in NVIDIA Isaac Lab in stages (reach, grasp and lift, carry and place, full moves).',
        'A browser version of the table runs with no robot: Human vs CPU, CPU vs CPU, live Stockfish analysis, hints, takebacks, PGN/FEN and a game journal.',
      ],
    },
    videos: [
      { src: p('pawnzi-scheme', 'demo.mp4'), poster: p('pawnzi-scheme', 'demo.jpg'), caption: 'Pawn Malone at the table' },
    ],
    images: [
      { src: p('pawnzi-scheme', 'checkmate.jpg'), caption: 'Checkmate: the hustle pays off' },
      { src: p('pawnzi-scheme', 'first-pick.jpg'), caption: 'First time it picked a pawn' },
      { src: p('pawnzi-scheme', 'center-drop.jpg'), caption: 'First time it dropped a pawn at the center' },
      { src: p('pawnzi-scheme', 'plays-with-engine.jpg'), caption: 'First time it plays with its brain' },
      { src: p('pawnzi-scheme', 'persona-pawn-malone.jpg'), caption: 'The Pawn Malone persona' },
      { src: p('pawnzi-scheme', 'persona-friend.jpg'), caption: 'A friend persona' },
      { src: p('pawnzi-scheme', 'at-the-table.jpg'), caption: 'At the table' },
    ],
    results: [
      'moonshark won more than 90% of hundreds of games against Stockfish at strengths up to 2100 Elo, inside a quarter-second move budget.',
      'In the digital twin, both arms played full games against each other (151 and 127 plies, both ending in checkmate), and the taught placement set down 31 of 31 pieces on the right square.',
      'Nearly 4,000 automated tests across 14 programs with zero failures, all against fakes and the simulator.',
      'An internal red team attacked the arm driver for five rounds and closed with no open P0 or P1 findings.',
    ],
    challenges: {
      bullets: [
        'A safety system that’s right is one that freezes: the composed simulation sometimes stalled 48 to 103 ms against a 47 ms freshness margin, and the guard froze the arms every time.',
        'Robots hear themselves: a speaker saying “yes” could confirm a move, so Pawn Malone’s lines never contain “yes” or “no”.',
        'The big arm has no brakes, so nothing cuts its power unless it is confirmed resting in its cradle.',
        'Licensing: we built OpenCV from source without GPL video codecs and audited 247 third-party packages across 23 lockfiles.',
      ],
    },
    learnings: {
      bullets: [
        'Simulate before you power anything: the digital twin caught bugs that would have been expensive on a real arm.',
        'Put the AI where it’s good: Claude picks challenges and understands loose phrasing; it doesn’t need to be in charge of legality or motors.',
        'Contracts are worth it: writing every interface first let 14 programs come together in a weekend.',
        'Personality is a feature: the same move feels different when someone across the table reacts to it.',
      ],
    },
    links: {
      demo: 'https://youtu.be/0GeE9_3yfYk',
      extra: [{ label: 'Devpost', href: 'https://devpost.com/software/pawnzi-scheme-starring-pawn-malone' }],
    },
  },

  // ---------------------------------------------------------------- Bionic Hand
  {
    slug: 'bionic-hand',
    title: 'Automated Bionic Hand',
    tagline:
      'A low-cost, 3D-printed, tendon-driven hand controlled by voice, with a text classifier that understands loosely phrased commands.',
    kind: 'Research',
    coverImage: p('bionic-hand', 'flexion-sequence.jpg'),
    tags: ['Arduino', 'MG996R servos', 'HC-05 Bluetooth', 'Linear SVM', '3D printing'],
    role: 'TODO: describe your part of the project',
    team: 'Urja Kohli, Charu Nigam, Shagata Chanda, Kritika Gandhi · supervised by Dr. Pooja Bhati',
    timeline: 'B.Tech major project, Mechanical and Automation Engineering, IGDTUW · April 2026',
    overview: {
      text: [
        'Nearly 10 million people live with limb amputation, almost 3 million of them upper-limb. In developing countries such as India, most still use cosmetic or passive prostheses that give little functional support.',
        'Existing systems are often designed around Western anthropometric data, are hard to package compactly, and rely on costly bio-signal control such as EMG. We set out to build a hand that is low cost, lightweight, easy to control and flexible to real user input.',
      ],
      bullets: [
        'Designed from Indian anthropometric data: average hand length about 179 mm, mean hand breadth about 82.2 mm.',
        'Voice control instead of EMG, plus a machine-learning layer so users are not limited to fixed commands.',
      ],
    },
    approach: {
      text: [
        'A layered pipeline turns a spoken command into finger motion: input → processing → control → actuation. Voice recognition and actuation live on separate sender and receiver units linked by Bluetooth, so each side can be built and debugged on its own.',
        'Control is open loop and gesture-level: one command sets the angles of all five servos at once. A text classifier sits in front of the gesture map so varied phrasings resolve to the same gesture.',
      ],
      bullets: [
        'Calibrated finger states: fully open ≈ 90°, half flexed ≈ 45°, fully closed ≈ 0° (about ±5° tolerance).',
        'Gestures: open hand, fist, pinch, half grip, grab, point, relax.',
        'Classifier: TF-IDF features; Logistic Regression, Linear SVM and Multinomial Naive Bayes compared; a 0.55 confidence threshold rejects uncertain predictions.',
      ],
      figures: [
        { src: p('bionic-hand', 'architecture.png'), caption: 'System architecture: input, processing, control and actuation layers' },
        { src: p('bionic-hand', 'control-flow.png'), caption: 'Voice command processing and gesture execution' },
        { src: p('bionic-hand', 'text-pipeline.png'), caption: 'Text classification pipeline' },
      ],
    },
    implementation: {
      text: [
        'Hardware: a multi-link PLA hand, 3D printed, with segmented phalanges on rotational joints. Nylon monofilament tendons (0.52 mm, 22 kg breaking force) run through channels in each finger to the servo horns.',
        'Software: embedded C on Arduino. The receiver maps each command ID to a gesture with a switch-case; the ML model is trained in Python on a labelled command dataset.',
      ],
      bullets: [
        'Actuation: five MG996R high-torque servos, one per finger, on PWM pins D5, D6, D9, D10 and D11, powered by a regulated 5 V, 5 A supply.',
        'PWM at about 50 Hz, with pulse widths of about 1 ms (0°) to 2 ms (180°).',
        'Sender: voice recognition module + Arduino + HC-05 (master). Receiver: Arduino + HC-05 (slave), paired with AT commands.',
        'Command IDs: Open 12, Close 11, Pinch 13, Grab 14, Point 15, Relax 16, Thumb 1.',
        'Dataset: 1,000 labelled commands across open, fist, pinch, power_grip, half_flex, relax and invalid, lowercased and deduplicated, split 80:20 with stratified sampling.',
      ],
      figures: [
        { src: p('bionic-hand', 'prototype.jpg'), caption: 'Assembled prototype with the servo-mounted palm and electronics' },
        { src: p('bionic-hand', 'sender-unit.jpg'), caption: 'Sender unit: voice recognition module, Arduino Nano and HC-05' },
      ],
    },
    videos: [
      { src: p('bionic-hand', 'hand-demo-1.mp4'), poster: p('bionic-hand', 'hand-demo-1.jpg'), caption: 'The hand moving through its gestures' },
      { src: p('bionic-hand', 'hand-demo-2.mp4'), poster: p('bionic-hand', 'hand-demo-2.jpg'), caption: 'Finger actuation' },
    ],
    images: [
      { src: p('bionic-hand', 'flexion-sequence.jpg'), caption: 'Sequential finger flexion, t = 0 s to 7.5 s' },
      { src: p('bionic-hand', 'object-grasping.jpg'), caption: 'Grasping objects of different shapes and sizes' },
      { src: p('bionic-hand', 'joint-angles.png'), caption: 'Finger joint angle vs time during flexion' },
      { src: p('bionic-hand', 'svm-confusion.png'), caption: 'Linear SVM confusion matrix' },
    ],
    results: [
      'Linear SVM reached 94% accuracy (macro and weighted averages 0.94), ahead of Logistic Regression (93%) and Naive Bayes (90.5%). Pinch had the highest F1-score (0.98).',
      'Full flexion of the fingers takes about 7 to 8 seconds in sequential mode, and motion stayed consistent over many cycles without loss of control or tension.',
      'Open hand, fist, pinch and half-grip gestures were performed with both synchronized and selective finger movement.',
      'Objects of different shapes and sizes (about 1 to 5 cm, soft and rigid) were gripped consistently.',
      'Voice commands triggered gestures with no observable delay, and the confidence filter rejected ambiguous or conversational phrases.',
    ],
    challenges: {
      bullets: [
        'Open-loop control cannot regulate grip force: smooth objects slipped slightly, and object thickness led to grips that were too loose or too tight.',
        'Tendon tension and routing had to be calibrated iteratively; small differences made fingers bend at slightly different speeds.',
        'Most classifier errors were between similar gestures (fist, half_flex, power_grip), and implicit commands such as “hold the needle carefully” were misread.',
        'Long-term tendon fatigue and durability were not tested systematically.',
      ],
    },
    learnings: {
      text: [
        'Even modest ML models perform well with careful preprocessing, dataset design and validation, and an invalid class plus a confidence threshold make an assistive device safer by preferring no action over a wrong one.',
      ],
      bullets: [
        'Next: closed-loop grasping with force-sensitive resistors on the fingertips.',
        'Next: reinforcement learning for grasping strategies.',
        'Next: more linguistic diversity in the dataset, real-time speech recognition, and running the model on embedded hardware.',
      ],
    },
    links: {
      report: p('bionic-hand', 'report.pdf'),
      paper: 'https://arxiv.org/abs/2608.25222',
    },
  },

  // ---------------------------------------------------------------- Doppelgänger
  {
    slug: 'doppelganger',
    title: 'Doppelgänger',
    tagline:
      'An interactive shared state for agentic software engineering: one typed graph of an app that a developer and a coding agent both read and edit.',
    kind: 'AI systems',
    coverImage: p('doppelganger', 'workstation.jpg'),
    tags: ['Coding agents', 'MCP', 'TypeScript', 'Code graphs', 'HCI'],
    role: 'TODO: describe your part of the project',
    team: 'Jerry Yin, Luke McFall, Urja Kohli, Tim Tan',
    timeline: 'Stanford CS 329M · Autumn 2026',
    overview: {
      text: [
        'Coding agents can now resolve real issues, but people still work with them mostly through chat. That makes intent hard to state precisely, and makes it hard to understand and verify what the agent actually changed.',
        'Passing tests don’t prove a fix meets the user’s intent, especially when one rule is enforced in several places. In a planted bug in Mirador, a 10,000-line bar point-of-sale app, Claude Code fixed the reported symptom, said all tests passed, and left the other two violations in place.',
      ],
    },
    approach: {
      text: [
        'Doppelgänger keeps one shared engineering representation that both the user and the agent can access and operate on, studied along three dimensions: human–agent interaction, the shared representation, and agent grounding.',
      ],
      bullets: [
        'Design tab (top-down): capture intent as a graph of screens and links before any code exists.',
        'Workstation (bottom-up): explain an existing app from a feature the user clicks to the code it reaches, organized as features, data (tests) and code.',
        'Two decompositions of the same code graph: semantic (Story, Parts, Code) and architectural (screens, routes, functions, database tables).',
        'Project-specific adapters separate the common representation from deterministic extraction, so it adapts to different implementations.',
      ],
      figures: [
        { src: p('doppelganger', 'design-tab-graph.png'), caption: 'Design tab: the screen graph, with suggested links for approval' },
        { src: p('doppelganger', 'story-view.png'), caption: 'Story view of a feature' },
      ],
    },
    implementation: {
      bullets: [
        'Scope: React-based mobile apps (an Expo app, an Express server and shared types).',
        'An extractor builds the graph, interactions, routes, tables, test headers and screens; a graph server provides the API, test runner, app proxy and agent panel.',
        'The Build/Test agent works through MCP servers: it selects features, highlights nodes, annotates, and draws proposed changes on the graph until the user approves them.',
        'Ten adapter types with fixed output contracts; a coding agent builds each project’s adapters, so extraction itself stays deterministic.',
        'Set up for Claude Code, Codex and Cursor.',
      ],
      figures: [
        { src: p('doppelganger', 'workstation-mirador.png'), caption: 'The Workstation on Mirador: running app, feature code graph and agent panel' },
        { src: p('doppelganger', 'code-view.png'), caption: 'Architectural code graph of a feature' },
      ],
    },
    images: [
      { src: p('doppelganger', 'workstation.jpg'), caption: 'The Workstation' },
      { src: p('doppelganger', 'design-tab-add-screen.png'), caption: 'Adding a screen in the Design tab' },
    ],
    results: [
      'Mirador bug-fix trials: Doppelgänger fixed all 12 bugs completely; Claude Code alone fixed 7. In the other five, Claude Code fixed the reported problem but missed the other places that broke the rule.',
      'Generalization: on three apps (lab1-todoApp, TripN, Mirador), extracted routes, functions, database tables and screens matched the reference counts (e.g. Mirador: 56/56 routes, 176/176 functions, 17/17 tables, 28/28 screens); interaction extraction is still incomplete.',
      'SWE-bench Multilingual (43 TypeScript tasks): the code graph raised Claude Code’s success rate from 0.70 to 0.86, but did not help Codex (0.81 → 0.79) or Grok (0.88 → 0.83). Its value depends on the agent and the task.',
    ],
    challenges: {
      bullets: [
        'Interaction extraction remains incomplete, and Mirador needed extensions to the shared readers, so adapters alone are not yet enough for every implementation.',
        'In some runs the graph first pointed the agent at irrelevant code, which lengthened exploration.',
        'The interaction evidence is a single case study analyzed by the system’s designers.',
      ],
    },
    learnings: {
      text: [
        'With suitable abstraction and decomposition, complex engineering information can be organized into one representation that users and agents use together, and it helps most when a requirement spans several places in the code.',
      ],
      bullets: [
        'Next: independent case studies with users of different backgrounds.',
        'Next: keep the design graph in step with the code so the Design tab works on imported apps.',
        'Next: evaluate adapters against ground truth on larger apps.',
      ],
    },
    links: {
      github: 'https://github.com/lmcfall13/doppelganger',
      report: p('doppelganger', 'report.pdf'),
    },
  },

  // ---------------------------------------------------------------- Conversational AI paper
  {
    slug: 'conversational-ai',
    title: 'Critical Insights into Leading Conversational AI Models',
    tagline:
      'A comparison of Gemini, DeepSeek, Claude, GPT and LLaMA on performance and accuracy, ethics and bias mitigation, and usability and integration.',
    kind: 'Research',
    tags: ['LLMs', 'Evaluation', 'AI ethics', 'Literature review'],
    role: 'Corresponding author',
    team: 'Urja Kohli, Aditi Singh, Arun Sharma',
    timeline: 'IGDTUW · arXiv 2025',
    overview: {
      text: [
        'Large language models are changing how businesses use software and how people work, and each is built on different architectures, training data and goals. Choosing one well means knowing how they differ in performance, ethical behaviour and usability.',
      ],
    },
    approach: {
      bullets: [
        'Five models: Google’s Gemini, High-Flyer’s DeepSeek, Anthropic’s Claude, OpenAI’s GPT models and Meta’s LLaMA.',
        'Three criteria: Performance & Accuracy, Ethics & Bias Mitigation, and Usability & Integration.',
        'Method: a systematic literature survey plus designed case studies, with 6–7 evaluations per model, drawing on journals, conference papers and grey literature.',
        'Comparison variables included language comprehension, content development, performance, scalability, and architecture & planning.',
      ],
    },
    results: [
      'Claude showed strong moral reasoning.',
      'Gemini was better at multimodal capabilities and has strong ethical frameworks.',
      'DeepSeek was strong at fact-based reasoning.',
      'LLaMA suits open applications.',
      'ChatGPT delivered balanced performance with a focus on usability.',
      'Conclusion: the models differ in how well they work, how easy they are to use and how they handle ethics, so the right choice depends on the use case.',
    ],
    links: {
      paper: 'https://arxiv.org/abs/2510.22729',
      report: p('conversational-ai', 'paper.pdf'),
    },
  },

  // ---------------------------------------------------------------- PostWeekly
  {
    slug: 'postweekly',
    title: 'PostWeekly',
    tagline: 'An Instagram content planning tool that helps small brands decide what to post, not just when.',
    kind: 'Product',
    tags: ['React', 'TypeScript', 'Hono', 'Prisma', 'LLMs'],
    role: 'TODO: describe your role',
    timeline: 'TODO: add dates',
    overview: {
      text: ['TODO: describe the problem PostWeekly solves and who it is for (the repo has no README to draw from)'],
    },
    implementation: {
      bullets: [
        'Frontend: React, TypeScript and Vite, styled with Tailwind and Radix UI, data fetching with TanStack Query.',
        'Pages: Dashboard, Plan, Schedule, Products and Profile, with email one-time-code login.',
        'Backend: Hono with Prisma and Better Auth, with API routes for brands, plans, posts, products, product images and Instagram.',
        'AI: caption, hook and post-image generation through LLM utilities for Azure OpenAI, Gemini and Grok.',
      ],
    },
    results: ['TODO: add usage or outcomes you can back up'],
    links: {
      demo: 'https://postweekly.app',
    },
  },

  // ---------------------------------------------------------------- Olivy
  {
    slug: 'olivy',
    title: 'Olivy',
    tagline:
      'Your AI marketing partner: it learns your brand from a URL, works out what will land, drafts the week, and only publishes what you approve.',
    kind: 'Product',
    coverImage: p('olivy', '07-hub.jpg'),
    tags: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Framer Motion'],
    role: 'TODO: describe your role',
    timeline: 'TODO: add dates',
    overview: {
      text: [
        'A high-fidelity product demo of the Olivy experience, built for video and investor walkthroughs. The demo brand is Perféro, a fragrance house.',
      ],
    },
    approach: {
      text: ['The flow: paste a site, pick the posts that feel like you, and Olivy hands back a drafted week.'],
      bullets: [
        'Paste your brand, and Olivy reads the site.',
        'Match: five Bumble-style rounds of two options each (reels, stills, emails and captions). Every pick teaches Olivy your taste.',
        'First post: a composed reel built from the picks, ready for Instagram and TikTok.',
        'Connect: optional connectors so Olivy can publish, reply and report.',
        'Hub: the week already drafted, with a handled-for-you ticker, channel filters and a command bar.',
        'Calendar, Brief and Settings: the scheduled queue, a weekly brief on what worked, and connector, brain and autopilot controls.',
      ],
    },
    implementation: {
      text: [
        'The demo is frontend-first: every number, post and event in the default flow is hardcoded, so it runs with no network and no API key. An optional Express server swaps the hardcoded brand for one analysed live from a real URL.',
      ],
      bullets: [
        'UI: React 19 + TypeScript, built with Vite, styled with Tailwind CSS 4.',
        'Motion: Framer Motion for screen transitions, the orb and the cursor.',
        'Routing: a tiny hash router with no router dependency; number keys jump between screens while presenting.',
        'Optional backend: Express 5 + Google Gemini for site analysis, A/B round generation and image generation.',
        'Screenshots captured headlessly with puppeteer-core and sharp.',
        'Frontend deployed to Vercel as a static build.',
      ],
    },
    images: [
      { src: p('olivy', '01-welcome.jpg'), caption: 'Welcome' },
      { src: p('olivy', '04-match-round-1.jpg'), caption: 'Match: picking between two reels' },
      { src: p('olivy', '05-first-post.jpg'), caption: 'First post' },
      { src: p('olivy', '07-hub.jpg'), caption: 'Hub: the drafted week' },
      { src: p('olivy', '08-calendar.jpg'), caption: 'Calendar' },
    ],
    links: {
      github: 'https://github.com/urja14kohli/olivydemo',
      demo: 'https://olivydemo.vercel.app',
    },
  },
]

export const getProject = (slug: string | undefined) => projects.find((x) => x.slug === slug)
