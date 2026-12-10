// All project content lives here. The home grid and every project page render from this array.
// To add a project: put its media in public/media/<slug>/ and add one object below.
// Any string that starts with "TODO:" renders as a visible placeholder on the site.

export type Figure = { src: string; caption?: string; /** Span the full width of the section. */ wide?: boolean }
export type Video = { src: string; poster?: string; caption?: string; /** Tall phone video. */ portrait?: boolean }
export type Table = { head: string[]; rows: string[][]; caption?: string }

/** A page section: paragraphs, bullets, a table, videos, figures, then optional titled sub-parts. */
export type Section = {
  text?: string[]
  bullets?: string[]
  table?: Table
  videos?: Video[]
  figures?: Figure[]
  parts?: (Section & { title: string })[]
}

export type Links = {
  github?: string
  report?: string
  reportLabel?: string
  demo?: string
  demoLabel?: string
  paper?: string
  /** Any other link, e.g. Devpost or a presentation. */
  extra?: { label: string; href: string }[]
}

export type Project = {
  slug: string
  title: string
  tagline: string
  /** Short label shown above the title, e.g. "Research" or "Robotics". */
  kind?: string
  timeline?: string
  /** Card and hero image. */
  coverImage?: string
  /** Optional muted, looping hero video (coverImage is its poster). */
  coverVideo?: string
  tags?: string[]
  /** Headline numbers shown under the hero. */
  highlights?: { value: string; label: string }[]
  overview?: Section
  approach?: Section
  implementation?: Section
  results?: Section
  challenges?: Section
  learnings?: Section
  /** Extra media for the gallery (most media sits inside the sections above). */
  videos?: Video[]
  images?: Figure[]
  links?: Links
}

const p = (slug: string, file: string) => `${import.meta.env.BASE_URL}media/${slug}/${file}`

export const projects: Project[] = [
  // ================================================================ Zipper Robot
  {
    slug: 'zipper-robot',
    title: 'Zipper Robot: Human Motions',
    tagline:
      'Measuring how the arms and trunk move while a person puts on or takes off a top, when the garment hides the very joints we want to track.',
    kind: 'Research',
    timeline: 'CHARM Lab, Stanford · Fall 2026',
    coverImage: p('zipper-robot', 'standing-don-3.jpg'),
    coverVideo: p('zipper-robot', 'standing-don-3.mp4'),
    tags: ['OptiTrack', 'OpenCap', 'Movella DOT IMUs', 'OpenSim', 'Python'],
    highlights: [
      { value: '55% → 85%', label: 'wrist and hand markers visible, knitted mesh vs tulle top over a taped suit' },
      { value: '42% → 11%', label: 'glove-marker time lost in long gaps (≥ 0.5 s)' },
      { value: '12 / 12', label: 'tulle trials tracked from the first frame (mesh jacket: 7 of 8 take-offs lost the skeleton)' },
      { value: '~40%', label: 'less error filling 1–3 s gaps with the IMU than with linear interpolation' },
    ],
    overview: {
      text: [
        'The Zipper Robot project needs to know how people actually move when they put on (don) and take off (doff) clothing, so that the motion can inform where zippers are placed in garment design. There are very few datasets of this motion, so we set out to record our own.',
        'The hard part is that the garment covers the body we are trying to measure. Optical markers disappear inside sleeves, and video-based tracking loses the arms under loose fabric. This work compares capture methods, quantifies how much each garment hides, iterates on the garment itself, and uses IMUs to fill the gaps the cameras miss.',
      ],
      parts: [
        {
          title: 'Why record our own data',
          text: [
            'The closest existing dataset, ROSELab (NGU) action recognition, records jacket donning and doffing with Kinect depth cameras. We could not import it successfully into OpenSim, which motivated recording our own data with better tracking.',
          ],
          figures: [{ src: p('zipper-robot', 'rose-dataset-opensim.jpg'), caption: 'Attempting to bring the ROSELab jacket data into OpenSim' }],
        },
      ],
    },
    approach: {
      parts: [
        {
          title: 'Choosing a capture method',
          text: ['Every capture method trades accuracy against how well it survives occlusion by clothing. We tested the first three this quarter.'],
          table: {
            head: ['Method', 'Advantages', 'Disadvantages'],
            rows: [
              ['Passive markers (OptiTrack)', 'Reliable, available at SRC', 'Occluded by clothing'],
              ['Markerless video (OpenCap)', 'Easy setup, no suit, integrated pipeline', 'Unreliable under occlusion, tuned for lower limbs'],
              ['IMU sensors', 'Reliable, not affected by occlusion', 'Drift; must be matched to the skeleton afterwards'],
              ['Active markers', 'Reliable', 'Occluded by clothing; needs a battery pack and electronics'],
              ['Xsens IMU suit', 'Reliable, not affected by occlusion', 'Very expensive, produced on request'],
              ['YSuit (capacitive fabric suit)', 'Reliable, not affected by occlusion', 'Not openly available, tailored to one body'],
            ],
          },
        },
        {
          title: 'Recording setup',
          bullets: [
            'OptiTrack: 13 cameras at 100 Hz in the SRC MoCap space, Motive 3.1, and a custom 25-marker upper-body skeleton.',
            'OpenCap: three smartphones, recorded at the same time as OptiTrack for a direct comparison.',
            'IMUs: 4 Movella DOT sensors on each upper arm and forearm, at 60 Hz.',
            'Tasks: don and doff a top, standing and sitting, 3 to 4 trials each.',
          ],
          figures: [
            { src: p('zipper-robot', 'opencap-camera-layout.jpg'), caption: 'OpenCap three-phone camera layout' },
            { src: p('zipper-robot', 's-skel-imu.png'), caption: 'Placement of the 25 markers and 4 IMUs' },
          ],
        },
        {
          title: 'What we measure',
          text: ['The same angle definitions are used for every system, and all angles are low-passed at 6 Hz (4th-order zero-lag Butterworth).'],
          bullets: [
            'Shoulder elevation: upper arm vs the trunk’s downward axis (0° = arm at the side).',
            'Elbow flexion: 0° = straight arm.',
            'Trunk lean: pelvis to mid-shoulder line vs vertical.',
          ],
        },
      ],
    },
    implementation: {
      parts: [
        {
          title: 'Iterating on the garment',
          text: [
            'Markers kept snagging on fabric or vanishing inside sleeves, so we treated the garment itself as part of the measurement system and went through four setups. The winning idea: tulle is a thin, open net, so the cameras’ light passes through it to the markers, even inside the sleeve.',
          ],
          table: {
            head: ['Setup', 'What happened'],
            rows: [
              ['1. Knitted mesh shirt', 'Markers snag on the knit; wrists hidden'],
              ['2. Wide-mesh jacket', 'No snagging, but wrists still hidden'],
              ['3. Tulle top', 'See-through, but catches on the suit’s Velcro'],
              ['4. Tulle top over a taped suit', 'See-through and slides on freely'],
            ],
          },
          figures: [
            { src: p('zipper-robot', 'garment-1-knit-mesh.jpg'), caption: '1. Knitted mesh shirt' },
            { src: p('zipper-robot', 'garment-2-mesh-jacket.jpg'), caption: '2. Wide-mesh jacket' },
            { src: p('zipper-robot', 'garment-3-tulle-top.jpg'), caption: '3. Tulle top' },
            { src: p('zipper-robot', 'garment-4-tulle-taped.jpg'), caption: '4. Tulle top over a taped suit' },
          ],
        },
        {
          title: 'OptiTrack pipeline',
          text: [
            'Motive turns the 25 markers into a skeleton, and a Python package (zipperbot) loads the exports, computes the joint angles, measures marker visibility and occlusion gaps, and renders skeleton videos and filmstrips. Each trial can be exported to joint-angle CSVs and OpenSim .trc files.',
          ],
          videos: [
            { src: p('zipper-robot', 'standing-don-trial.mp4'), poster: p('zipper-robot', 'standing-don-trial.jpg'), caption: 'One standing don trial: the 3D skeleton (left) and elbow and shoulder angles over time (right)' },
          ],
        },
        {
          title: 'IMU pipeline',
          bullets: [
            'Sync: the IMU clock is aligned to OptiTrack by cross-correlating the forearm’s angular speed. The correction was the same in all 24 arm recordings (−0.72 ± 0.01 s), which checks the sync.',
            'Mounting: each sensor’s fixed rotation on its segment is found by best-mapping its angular velocity onto the OptiTrack segment (Kabsch).',
            'IMU-only angles: start from the OptiTrack pose, then integrate the IMU rotations alone, using leave-one-out mounting estimates.',
            'Gap-filling test: hide 0.5 to 3 s of OptiTrack data where the markers were actually visible, refill it by interpolation or by the IMU anchored at both gap ends, and score against the hidden data.',
          ],
          figures: [{ src: p('zipper-robot', 'imus.jpg'), caption: 'The Movella DOT IMUs' }],
        },
        {
          title: 'Relabeling markers Motive never named',
          text: [
            'Motive waits for the whole skeleton to fit before it labels anything, so the start of a trial is often unlabeled. Our relabeler checks existing labels against a body model, extends marker paths only where the skeleton expects that marker, and runs forwards and backwards in time starting from the head, pelvis and hands.',
          ],
          figures: [{ src: p('zipper-robot', 'relabeling.jpg'), caption: 'Straight from Motive (left) vs after relabeling (right)' }],
        },
      ],
    },
    results: {
      text: ['All results come from one participant, so they are pilot results.'],
      parts: [
        {
          title: 'Phone video cannot replace markers for the arms',
          text: [
            'Recorded side by side, OpenCap followed the overall movement, but its arm angles differed from OptiTrack by about 23° to 32°. Trunk lean agreed within about 4°. OptiTrack therefore stays the reference, and the problem becomes keeping its markers visible.',
          ],
          videos: [
            { src: p('zipper-robot', 'opencap-vs-optitrack.mp4'), poster: p('zipper-robot', 'opencap-vs-optitrack.jpg'), caption: 'Standing doff recorded with both systems: phone video, OpenCap skeleton and OptiTrack skeleton' },
          ],
          figures: [{ src: p('zipper-robot', 'f-opencap.png'), caption: 'Difference from OptiTrack per angle: arm angles 23–32° off, trunk within 4°', wide: true }],
        },
        {
          title: 'The tulle top keeps the markers visible',
          text: [
            'Wrist and hand markers went from about 55% visible with the knitted mesh shirt to 85% with the tulle top over a taped suit. Time lost in long gaps (0.5 s or more, too long to interpolate) fell from 42% with the mesh jacket to 11%, and the longest gap shrank from 31 s to 4.6 s.',
          ],
          figures: [
            { src: p('zipper-robot', 'wrist-visibility.png'), caption: 'Wrist and hand markers visible (% of the time), setups 1 to 4' },
            { src: p('zipper-robot', 'f-gaps.png'), caption: 'Glove-marker time seen vs lost in short and long gaps, by garment' },
            { src: p('zipper-robot', 'f-heat.png'), caption: '% of tracked frames each marker was seen, by session', wide: true },
          ],
        },
        {
          title: 'Every trial is tracked, and the movement repeats',
          text: [
            'With the mesh jacket, 7 of 8 take-off trials lost the skeleton at the start. With the tulle top over the taped suit, all 12 trials were tracked from the first frame. Trials of the same task follow nearly the same movement: for standing don, the coefficient of multiple correlation was 0.68 to 0.76 with tulle vs 0.27 to 0.56 with the mesh jacket. The elbow varies more from trial to trial than the shoulder.',
          ],
          videos: [
            { src: p('zipper-robot', 'sitting-doff-3.mp4'), poster: p('zipper-robot', 'sitting-doff-3.jpg'), caption: 'Sitting take-off in the tulle top: three trials side by side, with elbow and shoulder angles synced by % of the movement' },
          ],
          figures: [
            { src: p('zipper-robot', 'f-raster.png'), caption: 'Skeleton tracked over time in every trial: mesh jacket (left) vs tulle top over a taped suit (right)', wide: true },
            { src: p('zipper-robot', 'f-cmc.png'), caption: 'Repeatability (CMC) per angle: mesh jacket vs tulle top' },
            { src: p('zipper-robot', 'frames-sitting-takeoff.png'), caption: 'Filmstrip of a sitting take-off' },
            { src: p('zipper-robot', 'f-wave.png'), caption: 'Shoulder and elbow angles for all four tasks, left and right arm', wide: true },
          ],
        },
        {
          title: 'IMUs fill the gaps, but drift on their own',
          text: [
            'The IMU-only elbow angle follows OptiTrack in shape (median r = 0.85) but drifts over longer stretches. Used to fill 1 to 3 s gaps, anchored at both ends, the IMU gave about 40% less error than linear interpolation. IMUs work best together with OptiTrack.',
          ],
          figures: [
            { src: p('zipper-robot', 'f-imu-trace.png'), caption: 'IMU-only elbow angle vs OptiTrack; grey = wrist markers hidden', wide: true },
            { src: p('zipper-robot', 'f-gapfill.png'), caption: 'Elbow error inside simulated gaps: interpolation vs IMU-assisted fill' },
          ],
        },
        {
          title: 'Relabeling and gap filling',
          bullets: [
            'On the Nov 5 sitting doff (the trial with the largest change), time until the first marker is named dropped from 6.4 s to 0 s, marker-frames named rose from 39% to 61%, and markers named at 6 s went from 0 to 17. Of the labels kept, 92% were right and 2% wrong; the rest were left blank.',
            'When a marker hides, the export goes blank and Motive’s skeleton guesses from the visible markers without looking ahead, then snaps back: a 25.6 cm marker jump after a 0.5 s gap, a typical 3–5 cm miss, 37+ cm for the worst 1 in 10 long gaps, and 60 cm after 11 s.',
            'Held-out tests: a trained gap fill beats cubic on long gaps (5.0 → 3.6 cm, better in 7 of 7 trials); Motive’s skeleton beats OpenCap as a live guess (8.6 vs 12.4 cm) and adding OpenCap gave no gain; skipping unsure labels gives 97% right on the names kept.',
          ],
          figures: [{ src: p('zipper-robot', 'hidden-marker-gap.jpg'), caption: 'A hidden left-elbow marker: what the export holds vs where Motive’s skeleton puts it' }],
        },
      ],
    },
    challenges: {
      bullets: [
        'One participant and one session per garment, so garment, practice and setup effects are partly mixed.',
        'Angles are vector angles from Motive’s solved skeleton, not OpenSim inverse kinematics.',
        'IMU mounting is estimated with OptiTrack; a standalone calibration pose would remove that dependence.',
        'Simulated gaps sit where markers were visible, so real gaps inside sleeves may be harder.',
        'OpenCap is complete but 4–12 cm off and noisy; it only beats holding still after about 1 s.',
      ],
    },
    learnings: {
      text: [
        'Marker-based motion capture works well with sheer garments, and recorded data has both ends of every gap, so gaps should be filled afterwards rather than guessed along the way. The setup extends to custom garments, including unconventional zipper placement, and to external subjects.',
      ],
      bullets: [
        'Record: 3+ markers per arm segment; calibrate OpenCap per posture (10 s each, sitting ≠ standing).',
        'Process: cubic fill under 0.6 s and the trained fill above; flag skeleton jumps; leave unsure names blank.',
        'Validate: score Motive’s fill on hidden markers; more participants and trials.',
        'Collaboration with Prof. Sung (UPenn) and Prof. Kramer-Bottiglio (Princeton) to use the YSuit.',
      ],
    },
    images: [
      { src: p('zipper-robot', 'all-trials.gif'), caption: 'All four tasks, three trials each, synced by % of the movement' },
      { src: p('zipper-robot', 'optitrack-suit.jpg'), caption: 'OptiTrack marker suit' },
      { src: p('zipper-robot', 'opencap-skeleton.jpg'), caption: 'OpenCap reconstructed skeleton and phone views' },
    ],
    links: {
      github: 'https://github.com/urja14kohli/zipperbot',
      extra: [
        { label: 'Lab presentation (Stanford login)', href: 'https://docs.google.com/presentation/d/166Ihr3D-1uDqrdnu9Ll4HYSF8YWPtm4B_0xz76ymUPU/edit?usp=sharing' },
      ],
    },
  },

  // ================================================================ Pawnzi Scheme
  {
    slug: 'pawnzi-scheme',
    title: 'Pawnzi Scheme, starring Pawn Malone',
    tagline:
      'A two-armed robot chess hustler that moves real pieces, trash-talks your blunders, and lets you play a real board by voice alone.',
    kind: 'Robotics',
    timeline: 'Cal Hacks 13.0',
    coverImage: p('pawnzi-scheme', 'checkmate.jpg'),
    tags: ['Robot arms', 'Rust', 'Python', 'MuJoCo', 'Claude', 'Stockfish'],
    highlights: [
      { value: '>90%', label: 'games won by our Rust engine against Stockfish at up to 2100 Elo' },
      { value: '~4,000', label: 'automated tests across 14 programs, zero failures' },
      { value: '31 / 31', label: 'pieces placed on the right square in the digital twin' },
      { value: '750 ms', label: 'all-clear dwell before an arm is allowed to move' },
    ],
    overview: {
      text: [
        'Every big city park has a chess hustler at a stone table with a clock, a stack of bills and running commentary on your mistakes. We built that guy: a robot that sits across a real wooden board, moves real pieces, slaps the clock and has opinions about your knight.',
        'Then the problem changed the project. If the robot already has hands, it can be your hands. Many people who grew up playing chess can no longer pick up the pieces because of injury, arthritis, a stroke or ALS. So Pawn Malone got a second job: a voice mode where you say your move and the arm plays it for you.',
      ],
      parts: [
        {
          title: 'Problem hunt',
          bullets: [
            'We asked 13 people at a Stanford robotics center, students and organisers at Cal Hacks, and sponsors. Every big feature came from someone we talked to.',
            'What we heard: accessibility and assistive robots for upper-limb disability; a tutor for beginners and a roaster for pros; name exactly who it helps and where AI could fail them.',
            'The real problem: one problem, two players, nobody to play with. Chess players who can’t move the pieces, and lonely or beginner players.',
          ],
        },
      ],
    },
    approach: {
      parts: [
        {
          title: 'The experience',
          bullets: [
            'The challenge: Claude picks a real, verified mate-in-2 from the Lichess puzzle database (only ones the arm can reach), or sets up a quick game against Stockfish matched to your level.',
            'The stake: play money on the table, odds on the clock, double or nothing.',
            'The sealed prediction: before you move, Pawn Malone seals his guess of your move as a salted cryptographic commitment, shown as a face-down card that flips after you press the clock.',
            'The move: you move by hand or by voice; the big arm plays his reply, the small arm slams the clock, and the face reacts to a Stockfish grade of every move. He roasts the moves, never the person.',
          ],
        },
        {
          title: 'Voice mode',
          text: ['Voice mode works in both Hustle mode (you vs Pawn Malone) and Hands mode (the robot is everyone’s hands), so someone who can’t move pieces can still play a real board with family and friends.'],
          bullets: [
            'Say it however you want: “Knight to f3” or “move my horse next to the king.”',
            'Cartesia transcribes, Claude proposes exactly one move, and our rules engine accepts it only if it is exactly one legal move. Ambiguous or illegal: it asks again.',
            'You confirm by voice or tap, and the arm moves it through the same safety guard as every other move.',
          ],
        },
        {
          title: 'Architecture',
          text: [
            'Fourteen programs in Python, Rust and TypeScript talk over one versioned message bus on ZeroMQ. Every interface was written down first in a contracts package (v1.1.0) so the team could build in parallel. Claude is walled off on purpose: it picks challenges, writes lines, explains solutions and understands loose phrasing, but never chooses moves, reads the board, decides legality or commands an arm.',
          ],
        },
      ],
    },
    implementation: {
      parts: [
        {
          title: 'Safety tier first',
          bullets: [
            'The guard is the only program allowed to command an arm. It owns speed and reach caps, the freeze and the interlock; drivers are disabled by default.',
            'Two independent hand watchers, a RealSense depth camera over the board and MediaPipe hand tracking on a side camera. Either one alone freezes both arms. Plus a foot-pedal freeze.',
            'The arm wakes only after 750 ms with both watchers clear and every heartbeat fresh, judged on the receiver’s clock; a stale input counts as “a hand is present”.',
          ],
        },
        {
          title: 'Chess, perception and persona',
          bullets: [
            'moonshark: our chess engine, a Rust port of moonfish on cozy-chess. Its rules core is the only source of chess legality.',
            'Engine host runs moonshark and Stockfish 19 over UCI, referees every move with a quality grade and streams live analysis.',
            'Perception: an overhead camera registers the board from ArUco tags and says “unknown” instead of guessing.',
            'Voice and face: Cartesia speech with lip timing sent to an animated face on a tablet.',
          ],
        },
        {
          title: 'Simulation first',
          text: [
            'A MuJoCo digital twin of the whole table (arms, cameras, pedals and injected faults), and a pick-and-place policy for the big arm trained in NVIDIA Isaac Lab in stages: reach, grasp and lift, carry and place, full moves. Even a learned policy never commands a motor directly.',
          ],
        },
      ],
      videos: [{ src: p('pawnzi-scheme', 'demo.mp4'), poster: p('pawnzi-scheme', 'demo.jpg'), caption: 'Pawn Malone at the table', portrait: true }],
    },
    results: {
      bullets: [
        'moonshark won more than 90% of hundreds of games against Stockfish at strengths up to 2100 Elo, inside a quarter-second move budget.',
        'In the digital twin, both arms played full games against each other (151 and 127 plies, both ending in checkmate), and the taught placement set down 31 of 31 pieces on the right square.',
        'Nearly 4,000 automated tests across 14 programs, all against fakes and the simulator, with zero failures.',
        'An internal red team attacked the arm driver for five rounds and closed with no open P0 or P1 findings.',
        'A browser version of the table runs with no robot: Human vs CPU, CPU vs CPU, live analysis, hints, takebacks and a game journal.',
      ],
    },
    challenges: {
      bullets: [
        'A safety system that’s right is one that freezes: the composed simulation sometimes stalled 48 to 103 ms against a 47 ms freshness margin, and the guard froze the arms every time.',
        'Robots hear themselves: a speaker saying “yes” could confirm a move, so Pawn Malone’s lines never contain “yes” or “no”.',
        'The big arm has no brakes, so nothing cuts its power unless it is confirmed resting in its cradle.',
        'Licensing: we built OpenCV without GPL video codecs and audited 247 third-party packages across 23 lockfiles.',
      ],
    },
    learnings: {
      bullets: [
        'Simulate before you power anything: the digital twin caught bugs that would have been expensive on a real arm.',
        'Put the AI where it’s good: Claude picks challenges and understands loose phrasing; it doesn’t need to be in charge of legality or motors.',
        'Contracts are worth it: writing every interface first let 14 programs come together in a weekend.',
        'Next: run voice mode with people who’ve lost hand mobility, measure freeze latency on the real arms against a 150 ms target, and take Pawn Malone to a real park.',
      ],
    },
    images: [
      { src: p('pawnzi-scheme', 'checkmate.jpg'), caption: 'Checkmate: the hustle pays off' },
      { src: p('pawnzi-scheme', 'first-pick.jpg'), caption: 'First time it picked a pawn' },
      { src: p('pawnzi-scheme', 'center-drop.jpg'), caption: 'First time it dropped a pawn at the center' },
      { src: p('pawnzi-scheme', 'plays-with-engine.jpg'), caption: 'First time it plays with its brain' },
      { src: p('pawnzi-scheme', 'persona-pawn-malone.jpg'), caption: 'The Pawn Malone persona' },
      { src: p('pawnzi-scheme', 'persona-friend.jpg'), caption: 'A friend persona' },
      { src: p('pawnzi-scheme', 'at-the-table.jpg'), caption: 'At the table' },
    ],
    links: {
      demo: 'https://youtu.be/0GeE9_3yfYk',
      demoLabel: 'Demo video',
      extra: [{ label: 'Devpost', href: 'https://devpost.com/software/pawnzi-scheme-starring-pawn-malone' }],
    },
  },

  // ================================================================ Bionic Hand
  {
    slug: 'bionic-hand',
    title: 'Automated Bionic Hand',
    tagline:
      'A low-cost, 3D-printed, tendon-driven hand controlled by voice, with a text classifier that understands loosely phrased commands.',
    kind: 'Research',
    timeline: 'IGDTUW · B.Tech major project · 2026',
    coverImage: p('bionic-hand', 'flexion-sequence.jpg'),
    tags: ['Arduino', 'MG996R servos', 'HC-05 Bluetooth', 'Linear SVM', '3D printing'],
    highlights: [
      { value: '94%', label: 'gesture prediction accuracy (TF-IDF + Linear SVM)' },
      { value: '1,000', label: 'labelled commands across 7 classes' },
      { value: '~7–8 s', label: 'to full finger flexion in sequential mode' },
      { value: '5', label: 'independently actuated fingers' },
    ],
    overview: {
      text: [
        'Nearly 10 million people live with limb amputation, almost 3 million of them upper-limb. In developing countries such as India, most still use cosmetic or passive prostheses that give little functional support.',
        'Existing systems are often designed around Western anthropometric data, struggle to package motors, electronics and power into a hand-sized device, and rely on costly bio-signal control such as EMG. We set out to build a hand that is low cost, lightweight, easy to control and flexible to how people actually phrase commands.',
      ],
      bullets: [
        'Designed from Indian anthropometric data: average hand length about 179 mm, mean hand breadth about 82.2 mm.',
        'Voice control instead of EMG, plus a machine-learning layer so users are not limited to fixed commands.',
      ],
    },
    approach: {
      text: [
        'A layered pipeline turns a spoken command into finger motion: input → processing → control → actuation. Voice recognition and actuation live on separate sender and receiver units linked by Bluetooth, so each side can be built and debugged on its own. Control is open loop and gesture-level: one command sets all five servo angles at once.',
      ],
      figures: [
        { src: p('bionic-hand', 'architecture.png'), caption: 'System architecture: input, processing, control and actuation layers' },
        { src: p('bionic-hand', 'control-flow.png'), caption: 'Voice command processing and gesture execution' },
      ],
      parts: [
        {
          title: 'Gesture map',
          text: ['Each finger has three calibrated states: fully open ≈ 90°, half flexed ≈ 45°, fully closed ≈ 0° (about ±5° tolerance from servo response and tendon tension).'],
          table: {
            head: ['Gesture', 'Thumb', 'Index', 'Middle', 'Ring', 'Little', 'Use'],
            rows: [
              ['Open hand', '90', '90', '90', '90', '90', 'Rest position'],
              ['Fist', '0', '0', '0', '0', '0', 'Power grasp'],
              ['Pinch', '45', '45', '90', '90', '90', 'Small objects'],
              ['Half grip', '45', '45', '45', '45', '45', 'Medium grasp'],
            ],
            caption: 'Servo angles (°) per gesture',
          },
        },
        {
          title: 'Understanding loose commands',
          text: [
            'Fixed voice commands force users to remember exact words. A text classifier in front of the gesture map lets “close your hand” and “make a fist” land on the same gesture. Commands are turned into TF-IDF vectors; Logistic Regression, Linear SVM and Multinomial Naive Bayes were compared, and a 0.55 confidence threshold rejects predictions the model is unsure about.',
          ],
          figures: [{ src: p('bionic-hand', 'text-pipeline.png'), caption: 'Text classification pipeline' }],
        },
      ],
    },
    implementation: {
      parts: [
        {
          title: 'Mechanical',
          text: [
            'A multi-link PLA hand, 3D printed, with segmented phalanges on rotational joints. Nylon monofilament tendons (0.52 mm, 22 kg breaking force) run through channels in each finger to the servo horns; tension flexes the finger and passive forces return it.',
          ],
          figures: [{ src: p('bionic-hand', 'prototype.jpg'), caption: 'Assembled prototype with the servo-mounted palm and electronics' }],
        },
        {
          title: 'Electronics and firmware',
          bullets: [
            'Five MG996R high-torque servos, one per finger, on PWM pins D5, D6, D9, D10 and D11, powered by a regulated 5 V, 5 A supply.',
            'PWM at about 50 Hz, with pulse widths of about 1 ms (0°) to 2 ms (180°).',
            'Sender: voice recognition module + Arduino + HC-05 (master). Receiver: Arduino + HC-05 (slave), paired with AT commands.',
            'Embedded C: the receiver maps command IDs to gestures with a switch-case (Open 12, Close 11, Pinch 13, Grab 14, Point 15, Relax 16, Thumb 1).',
          ],
          figures: [{ src: p('bionic-hand', 'sender-unit.jpg'), caption: 'Sender unit: voice recognition module, Arduino Nano and HC-05' }],
        },
        {
          title: 'Dataset',
          text: [
            '1,000 labelled commands across open, fist, pinch, power_grip, half_flex, relax and an invalid class for non-commands, lowercased, trimmed and deduplicated. Classes were fairly balanced (114 to 159 samples each) and split 80:20 with stratified sampling.',
          ],
        },
      ],
      videos: [
        { src: p('bionic-hand', 'hand-demo-1.mp4'), poster: p('bionic-hand', 'hand-demo-1.jpg'), caption: 'The hand moving through its gestures', portrait: true },
        { src: p('bionic-hand', 'hand-demo-2.mp4'), poster: p('bionic-hand', 'hand-demo-2.jpg'), caption: 'Finger actuation', portrait: true },
      ],
    },
    results: {
      parts: [
        {
          title: 'Motion and grasping',
          text: [
            'The fingers reach full flexion in about 7 to 8 seconds in sequential mode, and motion stayed consistent over many cycles with no loss of control or tension. Open hand, fist, pinch and half grip were performed with both synchronized and selective finger movement, and objects of different shapes and sizes (about 1 to 5 cm, soft and rigid) were gripped consistently. Voice commands triggered gestures with no observable delay.',
          ],
          figures: [
            { src: p('bionic-hand', 'flexion-sequence.jpg'), caption: 'Sequential finger flexion, t = 0 s to 7.5 s' },
            { src: p('bionic-hand', 'object-grasping.jpg'), caption: 'Grasping objects of different shapes and sizes' },
            { src: p('bionic-hand', 'joint-angles.png'), caption: 'Finger joint angle vs time during flexion: smooth, coordinated curves' },
          ],
        },
        {
          title: 'Command classification',
          text: [
            'Linear SVM was the best model at 94% accuracy, with macro and weighted averages of 0.94, so it became the final classifier. Pinch was the easiest class (F1 0.98). Naive Bayes struggled most with the invalid class, which matters because that class is what stops accidental actuation.',
          ],
          table: {
            head: ['Model', 'Accuracy', 'Macro F1'],
            rows: [
              ['Linear SVM', '0.94', '0.94'],
              ['Logistic Regression', '0.93', '0.93'],
              ['Multinomial Naive Bayes', '0.905', '0.90'],
            ],
          },
          figures: [{ src: p('bionic-hand', 'svm-confusion.png'), caption: 'Linear SVM confusion matrix on the 200-command test set' }],
        },
        {
          title: 'Confidence filtering',
          text: [
            'Most predictions fall between 0.65 and 0.90 confidence; ambiguous or conversational phrases cluster between 0.3 and 0.6. With the 0.55 threshold, the system rejected uncertain test phrases instead of moving the hand.',
          ],
        },
      ],
    },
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
        'Closed-loop grasping with force-sensitive resistors on the fingertips.',
        'Reinforcement learning for grasping strategies.',
        'More linguistic diversity, real-time speech recognition, and running the model on embedded hardware.',
      ],
    },
    links: {
      paper: 'https://arxiv.org/abs/2608.25222',
      report: p('bionic-hand', 'report.pdf'),
    },
  },

  // ================================================================ Doppelgänger
  {
    slug: 'doppelganger',
    title: 'Doppelgänger',
    tagline:
      'An interactive shared state for agentic software engineering: one typed graph of an app that a developer and a coding agent both read and edit.',
    kind: 'AI systems',
    timeline: 'Stanford CS 329M · Autumn 2026',
    coverImage: p('doppelganger', 'workstation.jpg'),
    tags: ['Coding agents', 'MCP', 'TypeScript', 'Code graphs', 'HCI'],
    highlights: [
      { value: '12 / 12', label: 'Mirador bugs fixed completely (Claude Code alone: 7)' },
      { value: '0.70 → 0.86', label: 'Claude Code success rate on SWE-bench Multilingual TS with the graph' },
      { value: '3 apps', label: 'imported with routes, functions, tables and screens fully recovered' },
    ],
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
        { src: p('doppelganger', 'workstation-mirador.png'), caption: 'The Workstation on Mirador: running app, feature code graph and agent panel', wide: true },
        { src: p('doppelganger', 'code-view.png'), caption: 'Architectural code graph of a feature' },
        { src: p('doppelganger', 'design-tab-add-screen.png'), caption: 'Adding a screen in the Design tab' },
      ],
    },
    results: {
      parts: [
        {
          title: 'Bug-fix trials on Mirador',
          text: [
            'We built 12 bug-fix tasks in Mirador. Each breaks one rule in two or three places while the app’s 184 tests still pass, and each bug report describes only one visible symptom. A task counts as fixed only if hidden tests for every planted place pass, along with the original tests, any new tests and a typecheck. Doppelgänger’s agent fixed all 12; Claude Code fixed 7. In the other five, Claude Code fixed the reported problem but missed the other places that broke the rule.',
          ],
        },
        {
          title: 'Generalization across codebases',
          table: {
            head: ['App', 'Routes', 'Functions', 'Tables', 'Screens', 'Interactions'],
            rows: [
              ['lab1-todoApp', '12/12', '64/64', '3/3', '13/13', '47/49'],
              ['TripN (MongoDB)', '18/18', '21/21', '5/5', '8/8', '27/28'],
              ['Mirador (~10k lines)', '56/56', '176/176', '17/17', '28/28', '193'],
            ],
            caption: 'Entities extracted by each app’s adapters, found / present in the code',
          },
        },
        {
          title: 'SWE-bench Multilingual (TypeScript)',
          table: {
            head: ['', 'Claude Code', 'Codex', 'Grok'],
            rows: [
              ['Tasks', '43', '43', '41'],
              ['Success without the graph', '0.70', '0.81', '0.88'],
              ['Success with the graph', '0.86', '0.79', '0.83'],
              ['Median time saved per task', '14.8 s', '−9.6 s', '17.6 s'],
            ],
          },
          text: ['The graph’s value depends on the agent and the task: only Claude Code improved on every metric.'],
        },
      ],
    },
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
        'Independent case studies with users of different backgrounds.',
        'Keep the design graph in step with the code so the Design tab works on imported apps.',
        'Evaluate adapters against ground truth on larger apps.',
      ],
    },
    links: {
      github: 'https://github.com/lmcfall13/doppelganger',
      report: p('doppelganger', 'report.pdf'),
    },
  },

  // ================================================================ Conversational AI paper
  {
    slug: 'conversational-ai',
    title: 'Critical Insights into Leading Conversational AI Models',
    tagline:
      'A comparison of Gemini, DeepSeek, Claude, GPT and LLaMA on performance and accuracy, ethics and bias mitigation, and usability and integration.',
    kind: 'Research',
    timeline: 'IGDTUW · arXiv 2025',
    coverImage: p('conversational-ai', 'fig2-cognitive-capabilities.png'),
    tags: ['LLMs', 'Evaluation', 'AI ethics', 'Literature review'],
    highlights: [
      { value: '5', label: 'models: Gemini, DeepSeek, Claude, GPT and LLaMA' },
      { value: '3', label: 'criteria: performance, ethics, usability' },
      { value: '6–7', label: 'evaluations per model' },
    ],
    overview: {
      text: [
        'Large language models are changing how businesses use software and how people live and work. Google, High-Flyer, Anthropic, OpenAI and Meta each build their models on different architectures, training data and goals, so the models differ in ways that matter when you pick one.',
        'This paper compares five leading LLMs on three factors, Performance & Accuracy, Ethics & Bias Mitigation, and Usability & Integration, to give researchers, developers and companies a clearer picture of each model’s strengths and limits.',
      ],
    },
    approach: {
      text: [
        'The review combines a systematic literature survey (journal and conference papers plus grey literature such as articles and blogs) with designed case studies. Each model went through 6–7 evaluations, using prompts built around its documented strengths and use cases.',
      ],
      bullets: [
        'Comparison variables: language comprehension, content development, performance, scalability, and architecture & planning.',
        'Quantitative ratings on a 0–2 scale for six cognitive capabilities (accuracy, reasoning, context, creativity, ambiguity, domain knowledge) and six deployment characteristics (consistency, intent understanding, error correction, task performance, speed, scalability).',
        'A prompt-based case study: (1) explain the causes of climate change and propose an evidence-based solution, (2) give a strategy for preventing bias in AI hiring decisions, (3) format sales data as a markdown table and justify the formatting.',
      ],
      figures: [{ src: p('conversational-ai', 'fig1-feature-comparison.png'), caption: 'Figure 1. Feature comparison of Gemini, ChatGPT, LLaMA and DeepSeek from the literature' }],
    },
    results: {
      parts: [
        {
          title: 'Cognitive capabilities',
          text: [
            'ChatGPT and Gemini scored above 1.5 in most categories. ChatGPT was strongest in creativity (near 2.0), Gemini in accuracy (about 1.9) and DeepSeek in handling ambiguity, while Claude was the most stable across categories and LLaMA scored slightly lower, especially in reasoning.',
          ],
          figures: [{ src: p('conversational-ai', 'fig2-cognitive-capabilities.png'), caption: 'Figure 2. Cognitive capabilities across models (scale 0–2)', wide: true }],
        },
        {
          title: 'Deployment characteristics',
          text: [
            'ChatGPT averaged about 1.8, strongest in consistency and speed of response. Gemini led user-intent understanding (close to 1.9), Claude was balanced at about 1.6 with task performance and consistency as its strongest areas, LLaMA was lower in scalability and error correction, and DeepSeek had some of the highest scores in task performance and scalability.',
          ],
          figures: [{ src: p('conversational-ai', 'fig3-core-capabilities.png'), caption: 'Figure 3. Core deployment capabilities (scale 0–2)', wide: true }],
        },
        {
          title: 'Case study',
          bullets: [
            'DeepSeek consistently produced the most evidence-based answers on ethical reasoning.',
            'Gemini stood out for multimodal capability and nuanced ethical frameworks, with answers useful in real situations, and uniquely offered an “Export to Sheets” option for the table.',
            'Claude showed good moral reasoning and spotted trends in the data, but its data-driven decision-making was less deep.',
            'ChatGPT was well-rounded and easy to use, though it didn’t always go into detail on ethical problems.',
            'LLaMA emphasized clarity and simplicity, which suits open applications but may not meet higher performance or ethical criteria.',
          ],
          figures: [{ src: p('conversational-ai', 'fig4-case-study-results.png'), caption: 'Figure 4. Case-study results across the three criteria' }],
        },
        {
          title: 'Conclusion',
          text: [
            'Claude has strong moral reasoning, Gemini leads on multimodal capability with strong ethical frameworks, DeepSeek is strong at fact-based reasoning, LLaMA suits open applications and ChatGPT delivers balanced, usage-focused performance. No model wins everywhere, so the right choice depends on the use case.',
          ],
        },
      ],
    },
    links: {
      paper: 'https://arxiv.org/abs/2510.22729',
      report: p('conversational-ai', 'paper.pdf'),
      reportLabel: 'Paper (PDF)',
    },
  },

  // ================================================================ PostWeekly
  {
    slug: 'postweekly',
    title: 'PostWeekly',
    tagline: 'A week of Instagram posts, done in minutes: on-brand captions, hooks and AI product photography, scheduled and published for you.',
    kind: 'Product',
    coverImage: p('postweekly', '07-weekly-posts.jpg'),
    tags: ['React', 'TypeScript', 'Hono', 'Prisma', 'Gemini', 'Instagram Graph API'],
    overview: {
      text: [
        'Small D2C and product brands know they should post consistently, but every post takes a shoot, a caption, hashtags and a reminder to hit publish. PostWeekly does that loop for them.',
        'You add your products once. The app learns your brand’s voice and writes a full week of posts with on-brand captions, scroll-stopping hooks and AI product photography, schedules them to your posting rhythm, and publishes them straight to Instagram. The founder’s job shrinks to review → approve → done.',
      ],
    },
    approach: {
      parts: [
        {
          title: 'The flow',
          bullets: [
            'Sign in with an email one-time code. No passwords.',
            'Set up the brand: name, description, tone, then a 6-step onboarding for audience, market, caption language (English, Hinglish, Hindi, global English), CTA style, keywords and posting rhythm.',
            'Optionally paste the website: an LLM pulls out a brand summary, tone and key product claims.',
            'Add products with up to 5 photos each. Every AI image is built from these real photos.',
            'Generate the week in one click, with live progress.',
            'Review: each day gets a different content angle (Product, Lifestyle, Feature, Social Proof, Brand Story). Edit by chat (“make it shorter”, “more playful”), regenerate, park or approve.',
            'Approved posts drop into morning or evening slots on the calendar and publish to Instagram.',
          ],
          figures: [
            { src: p('postweekly', '01-login.jpg'), caption: 'Sign in with a one-time code' },
            { src: p('postweekly', '02-brand-setup.jpg'), caption: 'Brand setup' },
            { src: p('postweekly', '03-onboarding.jpg'), caption: 'Onboarding: who do you sell to' },
            { src: p('postweekly', '05-add-product.jpg'), caption: 'Adding a product' },
            { src: p('postweekly', '06-generating.jpg'), caption: 'Generating the week' },
            { src: p('postweekly', '08-post-review.jpg'), caption: 'Open, edit and approve a post' },
          ],
        },
        {
          title: 'The post lifecycle',
          text: [
            'Posts move from draft → approved → scheduled → published, or get parked (kept but hidden from review). A brand can’t generate its next batch while unreviewed drafts are waiting (the “batch gate”), so the queue never piles up unseen.',
          ],
        },
      ],
    },
    implementation: {
      parts: [
        {
          title: 'Generating a plan',
          bullets: [
            'The plan endpoint validates the request: products, frequency (3/week, 5/week, daily, twice daily), goal (stay consistent, launch, sales, brand building), weeks and an optional focus product.',
            'A scheduler turns the frequency and the brand’s posting times into concrete slots.',
            'For each slot: pick a product and a content category, sample hooks from a curated library of proven Instagram hooks, call the text LLM with the full brand profile to write the caption, and call the image model to restyle the real product photo for that category, keeping the product, logo and colours intact.',
            'Posts are saved as drafts; if anything fails, the half-built plan is rolled back.',
          ],
        },
        {
          title: 'LLM provider chain',
          text: ['All text generation sits behind one interface with automatic fallback, and the preferred order is configurable.'],
          table: {
            head: ['Order', 'Provider', 'Used for'],
            rows: [
              ['1', 'Google Gemini', 'Captions, rewrites, brand extraction, image generation and editing'],
              ['2', 'Azure OpenAI', 'Captions, image generation and editing'],
              ['3', 'Grok on Azure', 'Text-only fallback'],
            ],
          },
        },
        {
          title: 'Stack',
          table: {
            head: ['Layer', 'Tech'],
            rows: [
              ['Frontend', 'React 18, TypeScript, Vite 6, React Router 6, TanStack Query v5'],
              ['UI', 'Tailwind CSS, Radix UI primitives, shadcn-style components'],
              ['Backend', 'Bun runtime, Hono'],
              ['Auth', 'better-auth with email OTP, Nodemailer over Resend SMTP'],
              ['Database', 'Prisma on SQLite (users, brands, products, plans, posts, social connections)'],
              ['Social', 'Instagram Graph API: OAuth, media containers, publish, insights'],
            ],
          },
        },
      ],
    },
    results: {
      text: [
        'The dashboard ties it together: products, this week’s posts, approvals, a posting-activity heatmap with streaks, Instagram insights, and connected Instagram and Facebook accounts.',
      ],
      figures: [
        { src: p('postweekly', '10-dashboard.jpg'), caption: 'Dashboard: consistency, streaks and connected accounts' },
        { src: p('postweekly', '09-calendar.jpg'), caption: 'Calendar with approved posts in their slots' },
      ],
    },
    links: {
      demo: 'https://www.postweekly.app',
      demoLabel: 'Live site',
    },
  },

  // ================================================================ Olivy
  {
    slug: 'olivy',
    title: 'Olivy',
    tagline:
      'An AI marketing partner: it learns your brand from a URL, works out what will land, drafts the week, and only publishes what you approve.',
    kind: 'Product',
    coverImage: p('olivy', '07-hub.jpg'),
    tags: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS 4', 'Framer Motion', 'Gemini'],
    overview: {
      text: [
        'Olivy is a proactive marketing partner for small brands. This project is a high-fidelity product demo of that experience, built for video and investor walkthroughs. The demo brand is Perféro, a fragrance house.',
        'The flow is simple: paste a site, pick the posts that feel like you, and Olivy hands back a drafted week.',
      ],
      figures: [{ src: p('olivy', '01-welcome.jpg'), caption: 'Welcome', wide: true }],
    },
    approach: {
      parts: [
        {
          title: '1–2. Paste your brand, and Olivy reads the site',
          figures: [
            { src: p('olivy', '02-url.jpg'), caption: 'Paste your brand' },
            { src: p('olivy', '03-generating.jpg'), caption: 'Olivy reads the site' },
          ],
        },
        {
          title: '3. Match',
          text: ['Five Bumble-style rounds of two options each: reels, stills, emails and captions. Every pick teaches Olivy your taste.'],
          figures: [
            { src: p('olivy', '04-match-round-1.jpg'), caption: 'Match: reels' },
            { src: p('olivy', '04-match-round-3.jpg'), caption: 'Match: emails' },
          ],
        },
        {
          title: '4–5. First post, then connect',
          text: ['A composed reel built from the picks, ready for Instagram and TikTok. Optional connectors let Olivy publish, reply and report.'],
          figures: [
            { src: p('olivy', '05-first-post.jpg'), caption: 'First post' },
            { src: p('olivy', '06-connect.jpg'), caption: 'Connect channels' },
          ],
        },
        {
          title: '6–7. Hub, calendar, brief and settings',
          text: ['The week, already drafted, with a handled-for-you ticker, channel filters and a command bar to tell Olivy what to do. Then a scheduled queue, a weekly brief on what worked, and connector, brain and autopilot controls.'],
          figures: [
            { src: p('olivy', '07-hub.jpg'), caption: 'Hub: the drafted week', wide: true },
            { src: p('olivy', '08-calendar.jpg'), caption: 'Calendar' },
            { src: p('olivy', '09-notifications.jpg'), caption: 'Brief' },
            { src: p('olivy', '10-settings.jpg'), caption: 'Settings' },
          ],
        },
      ],
    },
    implementation: {
      text: [
        'The demo is frontend-first: every number, post and event in the default flow is hardcoded, so it runs with no network and no API key. An optional Express server swaps the hardcoded brand for one analysed live from a real URL.',
      ],
      table: {
        head: ['Layer', 'Choice'],
        rows: [
          ['UI', 'React 19 + TypeScript 6'],
          ['Build', 'Vite 8'],
          ['Styling', 'Tailwind CSS 4; Instrument Serif, DM Sans and Inter'],
          ['Motion', 'Framer Motion (screen transitions, orb, cursor)'],
          ['Routing', 'A tiny hash router, no router dependency; number keys jump between screens while presenting'],
          ['Optional backend', 'Express 5 + Gemini: site analysis, A/B round generation, image generation'],
          ['Tooling', 'puppeteer-core + sharp to capture every screen headlessly'],
          ['Hosting', 'Vercel, as a static build'],
        ],
      },
    },
    links: {
      demo: 'https://olivydemo.vercel.app',
      demoLabel: 'Live demo',
      github: 'https://github.com/urja14kohli/olivydemo',
    },
  },
]

export const getProject = (slug: string | undefined) => projects.find((x) => x.slug === slug)
