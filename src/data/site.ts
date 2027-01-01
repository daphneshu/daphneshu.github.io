// All of the site's content lives in this file.
// Edit it, commit and push, and GitHub redeploys the site.

export const site = {
  name: "Daphne Shu",
  tagline: "Engineering Undergraduate at the University of Cambridge",
  location: "MEng, graduating 2029 · Cambridge, UK",
  lookingFor: "Open to engineering internships for summer 2027",
  email: "ys732@cam.ac.uk",
  cv: "/cv/Daphne-Shu-CV.pdf", // the website copy: no phone number
  links: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/daphne-yiwen-shu-aa613a247" },
    { label: "GitHub", url: "https://github.com/yds732" },
  ],
};

// Intro video, shown beside the portrait. Nothing shows until this is filled in.
// Put three files in public/intro/: a landscape (16:9) MP4, a still from it, and captions (.vtt).
// export const intro: Intro | undefined = { video: "/intro/intro.mp4", poster: "/intro/intro.jpg", captions: "/intro/intro.vtt", length: "0:45" };
export type Intro = { video: string; poster: string; captions: string; length: string };
export const intro: Intro | undefined = undefined;

// Skill highlights, straight under the header. `projects` are titles from the list below.
export type Highlight = { skill: string; tools: string; proof: string; figure: string; projects: string[] };
export const highlights: Highlight[] = [
  {
    skill: "Robotics & control",
    tools: "Isaac Sim, MuJoCo, reinforcement learning, inverse kinematics",
    proof: "In a team of five, tested reinforcement-learning control for inspection robots: 93% success in simulation, against 37% for Gemini.",
    figure: "93%",
    projects: ["Offshore rig inspection", "Tactile ORCA hand"],
  },
  {
    skill: "Computer vision",
    tools: "Python, camera calibration, 3D pose fitting",
    proof: "Used a single webcam to guide a real robot arm as it stacked a Jenga tower.",
    figure: "1 webcam",
    projects: ["Jenga-stacking robot arm, guided by a webcam"],
  },
  {
    skill: "Mechanical design",
    tools: "Fusion 360, SOLIDWORKS, Onshape, 3D printing",
    proof: "Designed and built a prize-winning metal truss in a pair. It held more than double its 1\u00a0kN target.",
    figure: "2.11 kN",
    projects: ["Structural design coursework", "The Cat Cycle"],
  },
  {
    skill: "Simulation & modelling",
    tools: "ANSYS, MATLAB, Python, fluid dynamics",
    proof: "Designed noise-reducing resonators in ANSYS as an intern, and fitted a glaze-melting model to 112,283 lab measurements.",
    figure: "112k points",
    projects: ["Helmholtz resonators for noise control", "glzer: simulating how ceramic glazes melt"],
  },
  {
    skill: "Electronics & prototyping",
    tools: "Raspberry Pi, Arduino, sensors, laser cutting",
    proof: "Built a Raspberry Pi system that checks a plant's soil every 15 minutes and waters it when it's dry.",
    figure: "A*",
    projects: ["Houseplant self-irrigation system"],
  },
  {
    skill: "Leading & communicating",
    tools: "Team lead, technical director, marketing head",
    proof: "Led a society rebrand that tripled its followers, and ran the technical side of three main shows at the ADC Theatre.",
    figure: "3×",
    projects: [],
  },
];

// The description on the home page, one paragraph per line.
export const about = [
  "I learn best by building things.",
  "My projects range from a robot hand and a VR experience to a pottery scanner and a machine that draws with pendulums. I like work that mixes hardware, software and design.",
  "At Cambridge, I lead the Robotics Society's bio-inspired project and organise events for the Entrepreneurship Society. Lately I've become curious about neurotech, and I'm open to where that leads.",
  "Outside engineering, I love musical theatre, chess, hiking and ceramics.",
];

export type Project = {
  title: string;
  context: string;
  summary: string;
  tags: string[];
  year: string;
  link?: string;
  image?: string; // put images in public/projects/ and use "/projects/name.jpg"
  video?: string; // optional looping clip (MP4 in public/projects/); `image` is its still
  more?: string[]; // extra images shown under the main one when the project is open
  points?: string[]; // bullet list shown after the first paragraph of the summary
};

export const projects: Project[] = [
  {
    title: "Tactile ORCA hand",
    context: "CUR · Project lead",
    summary:
      "I'm rebuilding the ORCA hand, an open-source, 17-joint, tendon-driven robot hand, around 25 Dynamixel XM335 servos I already own. The goal is to give it a sense of touch.\n\n" +
      "I'm new to robotics, and what hooked me is that a hand can have every joint a human hand has and still fumble an egg, because it can't feel what it's holding.\n\n" +
      "## Done so far\n\n" +
      "- Adapted the forearm tower to my servos from the exact CAD geometry. All 16 finger servos fit with zero interference, and the tendon paths are untouched.\n" +
      "- Built a simulation that drives every joint through a model of the XM335 motor, a spool and an elastic tendon. It reproduces the datasheet limits: speed capped at 53 rpm, stall at the 400 mA current limit.\n" +
      "- First hint of touch without a sensor: when a simulated finger closes on a rigid block, motor current rises from about 30 mA to 400 mA, and a threshold detects the contact about 180 ms later.\n\n" +
      "These are simulation results, and the model's friction and stiffness values are still estimates.\n\n" +
      "## Next\n\n" +
      "- Print a one-bay test piece, solve servo retention and cable routing, then build the full hand and measure the real numbers.\n" +
      "- Compare this hand's fingertip workspace with a human's and with other research hands.\n" +
      "- Read contact from motor current on the real hand, then build magnetic fingertip sensors that feel pressure and slip.\n\n" +
      "Vision: an affordable hand anyone can build that learns manipulation from human demonstration, and a clear answer to whether touch makes those skills measurably better.",
    tags: ["Dexterous manipulation", "Tendon-driven", "Tactile sensing", "MuJoCo", "CAD"],
    year: "Nov 2026 – now",
    image: "/projects/orca-hand.jpg",
    more: ["/projects/orca-contact-live.mp4", "/projects/orca-sim-current.jpg", "/projects/orca-hand-grasp.jpg", "/projects/orca-tower.jpg"],
  },
  {
    title: "Jenga-stacking robot arm, guided by a webcam",
    context: "Personal project · SO-101 arm",
    summary:
      "I'm teaching a low-cost 5 + 1 DoF SO-101 arm to build with blocks. One webcam finds them, and deterministic code makes every movement.\n\n" +
      "Built on a MacBook, with a single arm and no teleoperation data.\n\n" +
      "## Next\n\n" +
      "- Add a fourth layer. The first attempt knocked a block off the tower.\n" +
      "- Put an LLM agent in charge of planning, so that a typed instruction such as ‘put the red blocks on the left, and build a tower with the rest’ controls the arm.",
    points: [
      "Result: the real arm has stacked a three-layer, six-block tower. I straightened the first two layers by hand, then it added the third by itself in under two minutes.",
      "Perception: the webcam is calibrated to the table and gives block positions in mm, without an expensive depth camera.",
      "Alignment: the arm measures each block while still holding it, then corrects the gap before letting go.",
      "Motion: inverse kinematics for top-down grasps. The same control code runs the real arm and a MuJoCo simulation, where I test each change first.",
      "Learning: in a separate simulated sorting task, a policy (ACT) trained on 200 demonstrations succeeded on 38 of 50 layouts it had never seen.",
    ],
    tags: ["Computer vision", "Inverse kinematics", "MuJoCo", "Imitation learning"],
    year: "Nov 2026 – now",
    image: "/projects/so101-jenga.jpg",
    more: ["/projects/so101-tower.jpg"],
  },
  {
    title: "Offshore rig inspection",
    context: "Agentverse 2026 Hackathon · Robotics track",
    summary:
      "A photoreal offshore oil rig in NVIDIA Isaac Sim for a multi-robot inspection and repair fleet, built in a team of five. I worked on perception, inverse-kinematics arm control and force-limited contact, and designed Gemini safety tooling. RL control reached 93% success against Gemini's 37%, with decisions about 100,000× faster.",
    tags: ["Isaac Sim", "Reinforcement learning", "Gemini", "IK"],
    year: "2026",
    link: "https://www.desmondzee.tech/projects/offshore-rig",
    image: "/projects/offshore-rig.jpg",
    video: "/projects/offshore-rig.mp4",
  },
  {
    title: "ECHO",
    context: "EduX Hackathon · 1st place overall and Track 4 winner",
    summary:
      "ECHO is an immersive VR experience that puts users inside a near-future world shaped by AI, then asks them to decide what happens next. It explores the relationships people form with AI, and draws attention to how those bonds can quietly reshape our connections with each other.\n\n" +
      "It is important to educate children growing up about the risks of interacting with artificial intelligence, especially at the vital stage where friendships and social skills are formed. Rather than being told about the problem, users live it through branching choices, and the story responds to what they decide, turning abstract ethics into lived trade-offs.\n\n" +
      "I designed the narrative and interaction flow, and built the environment so that each decision carries visible consequences. I created the 3D assets in Manifest and prototyped the game with AI-assisted coding.\n\n" +
      "The aim was to spark better conversations about the futures we're building, and the debrief after each session is where most of the learning happens.",
    tags: ["VR", "3D assets", "Game design", "AI Education"],
    year: "2026",
    link: "https://lnkd.in/emjcb2B5",
    image: "/projects/echo.jpg",
    video: "/projects/echo.mp4",
    more: ["/awards/edux-demo.jpg", "/awards/edux-trophy.jpg", "/awards/edux-team.jpg"],
  },
  {
    title: "Helmholtz resonators for noise control",
    context: "Mechanical Engineering Intern · Innova Nanojet Tech.",
    summary:
      "Investigated noise and vibration sources with ANSYS Harmonic Acoustics, then designed, optimised and validated Helmholtz resonators with porous absorption to maximise transmission loss.",
    tags: ["ANSYS", "Acoustics", "Optimisation"],
    year: "2026",
  },
  {
    title: "glzer: simulating how ceramic glazes melt",
    context: "Personal project · Fluid simulation",
    summary:
      "A physics-based predictor of where a glaze will run, thin and pool on a pot, from its recipe, firing schedule and the pot's shape.",
    points: [
      "Melt: a Vogel–Fulcher–Tammann viscosity model, fitted to 112,283 lab measurements from SciGlass and gpvisc. On publications held out of the fit, the median error for glaze-like melts is a factor of 1.4.",
      "Flow: I used thin-film lubrication equations on a curved surface, solved by finite volumes with adaptive, semi-implicit time steps.",
      "Checks: tested against published analytical results for levelling, Rayleigh–Taylor dripping and flow down a vertical wall.",
    ],
    tags: ["Fluid dynamics", "Numerical methods", "TypeScript", "Python"],
    year: "2026",
    image: "/projects/glzer.jpg",
    more: ["/projects/glzer-paint.jpg"],
  },
  {
    title: "Structural design coursework",
    context: "Cambridge · Structural Design Coursework Prize",
    summary:
      "Worked in a pair to design and build a low-cost metal truss for specified loads, then tested it to failure and proposed improvements. It held 2.11\u00a0kN, more than double the 1\u00a0kN minimum, and won the coursework prize.",
    tags: ["Structural design", "Load testing"],
    year: "2026",
    image: "/awards/structural-load-test.jpg",
    video: "/awards/structural-load-test.mp4",
  },
  {
    title: "The Cat Cycle",
    context: "CUES × MechSoc Arduino Hackathon",
    summary:
      "An app that plots washing-machine vibrations from sensors and alerts users, linking MATLAB and Arduino. I also modelled and 3D-printed a modular, customisable casing in Fusion 360.",
    tags: ["Arduino", "MATLAB", "Fusion 360", "3D printing"],
    year: "2026",
    image: "/projects/cat-cycle-3.jpg",
    more: ["/projects/cat-cycle-1.jpg", "/projects/cat-cycle-2.jpg", "/projects/cat-cycle-4.jpg"],
  },
  {
    title: "Body Notebook",
    context: "Personal project · GCSE biology website",
    summary:
      "An interactive GCSE biology notebook with a hand-drawn look. It's the tool I wish I'd had, built around the way I study.",
    points: [
      "Content: 36 topics and 91 animated diagrams, with notes, quizzes and more.",
      "Exams: covers 10 GCSE and IGCSE specifications, and you can choose which content to show.",
    ],
    tags: ["Education", "Interaction design", "Animation", "TypeScript"],
    year: "2026",
    link: "https://body-notebook-tau.vercel.app",
    image: "/projects/body-notebook.jpg",
    more: ["/projects/body-notebook-heart.jpg"],
  },
  {
    title: "Forms: a CT scan for pottery, using just a camera",
    context: "Personal project · Web app",
    summary:
      "When you throw a pot, the only way to really see its walls is to cut it in half. I'm building a web app that lets you keep the pot. Point your phone at it, watch a 3D model get carved out of virtual clay in real time, then drag a slider to slice through it and see how even your walls are.\n\n" +
      "My favourite part is that the pot does half the maths. Its rim is a circle, and how squashed that circle looks on screen tells you where the camera is. No markers, no special sensors, just geometry!\n\n" +
      "## What I'm learning\n\n" +
      "Computer vision, camera geometry, 3D reconstruction, real-time graphics, and how to be honest about what a measurement can't tell you.\n\n" +
      "## Tech stack\n\n" +
      "TypeScript, Vite, three.js, and image processing written from scratch, all running in the browser.\n\n" +
      "Next stop: the pottery wheel.",
    tags: ["Computer vision", "3D reconstruction", "TypeScript", "three.js"],
    year: "2026",
  },
  {
    title: "Harmonograph",
    context: "Personal project · Golden Spanner Award",
    summary:
      "Designed and built a three-axis harmonograph, modelling it in 3D CAD and building it through carpentry. Three damped pendulums swing along independent axes, and their superposed motion drives a pen to trace harmonic figures. It won the Golden Spanner Award. I shared it as an interactive display at the Tonbridge Science Conference, where visitors adjusted the pendulum frequencies to draw their own unique figure and take it home.",
    tags: ["Mechanical design", "3D modelling", "Carpentry"],
    year: "2024",
    image: "/projects/harmonograph.jpg",
    more: ["/gallery/g39.mp4", "/awards/golden-spanner.mp4"],
  },
  {
    title: "Houseplant self-irrigation system",
    context: "EPQ artefact · A*",
    summary:
      "Designed and built an automatic watering system for the orchid in my sixth-form dorm, where the radiator made the soil dry out unpredictably. A Raspberry Pi 4 reads a resistive FC-28 soil-moisture sensor through an MCP3008 analogue-to-digital converter. Every 15 minutes it checks the soil and, if it has dropped below the threshold I calibrated for the orchid, runs a 9 V peristaltic pump through a motor driver for 60 seconds.\n\n" +
      "A single front button gives a manual 10-second water and brings up a face on a 128×64 I2C OLED screen that changes with how dry the soil is. A background thread listens for the button between readings. Everything sits in a laser-cut purple acrylic enclosure beneath a clear water reservoir.\n\n" +
      "It was my EPQ, run over six months from feasibility research through wiring, Python coding and testing, and my first time working with a Raspberry Pi and electronics. Along the way I replaced a faulty YL-69 sensor with an FC-28, swapped an RGB LED for the OLED after user feedback, and dropped a nitrogen-dosing idea to keep the design simple.",
    tags: ["Raspberry Pi", "Python", "Electronics", "Laser cutting"],
    year: "2023 – 2024",
    image: "/projects/irrigation.jpg",
    more: [
      "/projects/irrigation-wiring.jpg",
      "/projects/irrigation-oled.jpg",
      "/projects/irrigation-flowchart.jpg",
    ],
  },
];

export type Entry = {
  role: string;
  org: string;
  dates: string;
  detail?: string;
  bullets?: string[];
  link?: { label: string; url: string };
};

export const experience: Entry[] = [
  {
    role: "Team Lead, Bio-inspired Robotics",
    org: "Cambridge University Robotics",
    dates: "Nov 2026 – now",
    detail: "Leading a student team rebuilding the open-source, 17-joint ORCA robot hand. Adapted its forearm to new servos in CAD and built a simulation that senses finger contact from motor current alone.",
  },
  {
    role: "Mechanical Engineering Intern",
    org: "Innova Nanojet Tech.",
    dates: "Aug – Sep 2026",
    detail: "Found noise and vibration sources with ANSYS Harmonic Acoustics, then designed, optimised and validated Helmholtz resonators to reduce them.",
  },
  {
    role: "Trading & Research Spring Week",
    org: "Jane Street",
    dates: "2026",
    detail: "Spring week programme in trading and research.",
  },
  {
    role: "Participant",
    org: "Huawei AI Hackathon",
    dates: "Oct 2026",
    detail: "Trained and fine-tuned a DeepSeek agent's decision-making across a 48-month simulated job.",
  },
  {
    role: "Mechanical Lead",
    org: "FIRST Tech Challenge · National Finalist",
    dates: "2023 – 2025",
    detail: "Led mechanical design and iterative prototyping in Fusion 360, from planning to competition.",
  },
  {
    role: "Design Intern",
    org: "OrganLike",
    dates: "2023 – 2024",
    detail: "Designed packaging and modelled moulds for artificial arteries and organs in Blender and Fusion 360.",
  },
];

export const leadership: Entry[] = [
  {
    role: "Technical Director",
    org: "ADC Theatre",
    dates: "2025 – 2026",
    detail: "Technical director for three main shows; toured five venues in four countries with the European Theatre Group.",
  },
  {
    role: "Communications & Marketing Head",
    org: "Queens' Entrepreneurship Society",
    dates: "2026 – now",
    detail: "Led a full rebrand that tripled social media followers; run the weekly newsletter and events.",
  },
  {
    role: "Webmaster",
    org: "CUWES",
    dates: "Mar 2026 – now",
    bullets: [
      "Redesigned the website's look and UI, which had been out of date for two years.",
      "Keep the site updated and maintained.",
      "Rebuilt the graphics in code (CSS) instead of widgets so the site loads faster.",
    ],
    link: { label: "CUWES website", url: "https://cuwes.soc.srcf.net" },
  },
  {
    role: "Event Officer",
    org: "Cambridge University Engineering Society (CUES)",
    dates: "Jun 2026 – now",
  },
];

export const education: Entry[] = [
  {
    role: "Engineering Undergraduate",
    org: "University of Cambridge",
    dates: "2025 – 2029",
    detail: "Structural Design Coursework Prize (2026). Before Cambridge: Senior Physics Challenge Gold (2025), BMO1 Merit (2023, 2025) and Royal Society of Chemistry Olympiad Gold (2024).",
  },
];

// Awards. Add `media` to show photos or videos under an award:
// photos open full-size when clicked; a video with `silent: true` loops with no sound.
// Gallery page (/gallery). Put photos in public/gallery/ and add a line here.
// ratio is width / height. For a video, `src` is its still and `video` the MP4;
// it plays silently on a loop. Leave out `src` to show a placeholder tile.
export const galleryTags = [
  { id: "projects", label: "Projects" },
  { id: "photography", label: "Pictures" },
  { id: "cooking", label: "Cooking" },
  { id: "theatre", label: "Theatre sets" },
] as const;
export type GalleryTag = (typeof galleryTags)[number]["id"];
// tag picks which filter button shows the photo
export type Photo = { src?: string; video?: string; alt: string; ratio: number; tag: GalleryTag; tone?: [string, string] };

export const gallery: Photo[] = [
  { src: "/gallery/g02.jpg", tag: "theatre", alt: "MEDEA set piece in the workshop", ratio: 1600 / 1200 },
  { src: "/gallery/g04.jpg", tag: "projects", alt: "Finished steel truss, before testing", ratio: 1600 / 1200 },
  { src: "/gallery/g05.jpg", tag: "theatre", alt: "Theatre stage set", ratio: 1600 / 1200 },
  { src: "/gallery/g06.jpg", tag: "cooking", alt: "Coffee cake, Matron’s recipe", ratio: 1600 / 1200 },
  { src: "/gallery/g07.jpg", tag: "projects", alt: "Finished steel truss, after testing", ratio: 1200 / 1600 },
  { src: "/gallery/g10.jpg", tag: "cooking", alt: "Bowl of food", ratio: 1200 / 1600 },
  { src: "/gallery/g13.jpg", tag: "cooking", alt: "Chicken and garlic naan", ratio: 1600 / 1200 },
  { src: "/gallery/g14.jpg", tag: "cooking", alt: "Franzbrötchen, from Hamburg", ratio: 900 / 1600 },
  { src: "/gallery/g15.jpg", tag: "cooking", alt: "Dog eyeing breakfast", ratio: 1200 / 1600 },
  { src: "/gallery/g16.jpg", tag: "photography", alt: "Kyoto Bamboo Forest | 2026", ratio: 1600 / 901 },
  { src: "/gallery/g17.jpg", tag: "photography", alt: "Train safety wave | 2026", ratio: 1600 / 1067 },
  { src: "/gallery/g18.jpg", tag: "photography", alt: "Rusty bridge, a fast-moving boat, from an old train | 2026", ratio: 1600 / 901 },
  { src: "/gallery/g19.jpg", tag: "photography", alt: "Wooden prayer plaques | 2026", ratio: 1600 / 1067 },
  { src: "/gallery/g20.jpg", tag: "photography", alt: "Melting festival float and the time | 2026", ratio: 1600 / 1067 },
  { src: "/gallery/g21.jpg", tag: "photography", alt: "Sky blue scull | 2026", ratio: 1200 / 1600 },
  { src: "/gallery/g23.jpg", tag: "cooking", alt: "Cinnamon and nectarine porridge", ratio: 1200 / 1600 },
  { src: "/gallery/g24.jpg", tag: "photography", video: "/gallery/g24.mp4", alt: "Sunset rays to Edinburgh | 2026", ratio: 9 / 16 },
  { src: "/gallery/g26.jpg", tag: "theatre", alt: "Building a set", ratio: 1440 / 1080 },
  { src: "/gallery/g27.jpg", tag: "theatre", alt: "Set construction", ratio: 1600 / 1200 },
  { src: "/gallery/g28.jpg", tag: "theatre", alt: "Painted backdrop", ratio: 1024 / 768 },
  { src: "/gallery/g29.jpg", tag: "cooking", alt: "Berries and cream 3-tier sponge, shared kitchen", ratio: 1200 / 1600 },
  { src: "/gallery/g30.jpg", tag: "projects", alt: "Entrepreneurship Society table at the societies’ fair", ratio: 1600 / 1067 },
  { src: "/gallery/g32.jpg", tag: "cooking", alt: "Coffee macarons", ratio: 1600 / 1200 },
  { src: "/gallery/g33.jpg", tag: "photography", alt: "Sunset for our last day on tour, Switzerland | 2025", ratio: 1600 / 1200 },
  { src: "/gallery/g34.jpg", tag: "photography", alt: "Swiss winter foggy walk | 2025", ratio: 1600 / 1200 },
  { src: "/gallery/g35.jpg", tag: "theatre", alt: "Cast photo on stage", ratio: 720 / 540 },
  { src: "/gallery/g36.jpg", tag: "photography", alt: "Chicago water fireworks | 2025", ratio: 900 / 1600 },
  { src: "/gallery/g37.jpg", tag: "photography", alt: "Above the Swiss peaks | 2025", ratio: 1200 / 1600 },
  { src: "/gallery/g39.jpg", tag: "projects", video: "/gallery/g39.mp4", alt: "Unfinished harmonograph in the workshop", ratio: 720 / 1280 },
  { src: "/gallery/g40.jpg", tag: "theatre", alt: "3D model of a stage set", ratio: 708 / 338 },
  { src: "/gallery/g41.jpg", tag: "projects", alt: "Harmonograph drawing with the science conference organiser", ratio: 836 / 1108 },
  { src: "/gallery/g43.jpg", tag: "projects", alt: "FTC, before finals", ratio: 1200 / 1600 },
  { src: "/gallery/g44.jpg", tag: "projects", alt: "FTC, first prototype", ratio: 900 / 1600 },
  { src: "/gallery/g45.jpg", tag: "projects", alt: "Harmonograph setup at the Tonbridge Science Conference", ratio: 1206 / 1595 },
  { src: "/gallery/g46.jpg", tag: "photography", alt: "Fog in the valley, Switzerland | 2025", ratio: 1200 / 1600 },
  { src: "/gallery/g47.jpg", tag: "theatre", alt: "Box set of a living room on stage during rehearsal", ratio: 1556 / 876 },
  { src: "/gallery/g48.jpg", tag: "theatre", alt: "Set with ladders, rope rigging and hanging lights", ratio: 1600 / 1200 },
  { src: "/gallery/g49.jpg", tag: "theatre", alt: "Cast and crew on stage with the ladder set", ratio: 1600 / 1200 },
  { src: "/gallery/g50.jpg", tag: "theatre", alt: "Wilson's Garage sign and petrol pump prop backstage", ratio: 1200 / 1600 },
  { src: "/gallery/g51.jpg", tag: "photography", alt: "Frisbees above the fog, Switzerland | 2025", ratio: 1600 / 1200 },
  { src: "/gallery/g52.jpg", tag: "photography", alt: "Tree, Bench, Lake, Fog, Mountains | 2025", ratio: 1600 / 900 },
  { src: "/gallery/g53.jpg", tag: "photography", alt: "Lanterns in Kyoto | 2026", ratio: 1600 / 1067 },
  { src: "/gallery/g54.jpg", tag: "photography", alt: "Alley, Kyoto | 2026", ratio: 1067 / 1600 },
  { src: "/gallery/g55.jpg", tag: "photography", alt: "Stone skipping, Kyoto | 2026", ratio: 1067 / 1600 },
  { src: "/gallery/g56.jpg", tag: "photography", alt: "Red torii gates and trees, Kyoto | 2026", ratio: 1600 / 1067 },
  { src: "/gallery/g57.jpg", tag: "photography", alt: "Open kitchen, Nara | 2026", ratio: 1600 / 1067 },
  { src: "/gallery/g58.jpg", tag: "photography", alt: "Deer and tree, Nara | 2026", ratio: 1600 / 1067 },
  { src: "/awards/edux-demo.jpg", tag: "projects", alt: "Demoing ECHO VR at the EduX Hackathon", ratio: 3 / 2 },
  { src: "/awards/edux-trophy.jpg", tag: "projects", alt: "UK EduX Hackathon champion trophy", ratio: 1165 / 1800 },
  { src: "/awards/edux-team.jpg", tag: "projects", alt: "EduX Hackathon", ratio: 3 / 2 },
  { src: "/awards/structural-load-test.jpg", video: "/awards/structural-load-test.mp4", tag: "projects", alt: "Steel truss load test, bore the most weight", ratio: 16 / 9 },
  { src: "/awards/golden-spanner.jpg", video: "/awards/golden-spanner.mp4", tag: "projects", alt: "Golden Spanner Award trophy, for the harmonograph", ratio: 9 / 16 },
  { src: "/projects/orca-hand.jpg", tag: "projects", alt: "Tactile ORCA hand in MuJoCo simulation", ratio: 960 / 720 },
  { src: "/projects/orca-contact-live.jpg", video: "/projects/orca-contact-live.mp4", tag: "projects", alt: "ORCA finger closing on a block, motor current shows contact", ratio: 1920 / 1080 },
  { src: "/projects/orca-sim-current.jpg", tag: "projects", alt: "ORCA simulation plots: joint step, motor speed and contact current", ratio: 2080 / 598 },
  { src: "/projects/orca-hand-grasp.jpg", tag: "projects", alt: "ORCA hand grasp poses in simulation", ratio: 1800 / 450 },
  { src: "/projects/orca-tower.jpg", tag: "projects", alt: "ORCA forearm tower adapted to the XM335 servo in CAD", ratio: 1800 / 795 },
  { src: "/projects/offshore-rig.jpg", video: "/projects/offshore-rig.mp4", tag: "projects", alt: "Agentverse: offshore rig inspection robots in Isaac Sim", ratio: 1280 / 720 },
  { src: "/projects/echo.jpg", video: "/projects/echo.mp4", tag: "projects", alt: "ECHO, about relationships with AI", ratio: 1280 / 660 },
  { src: "/projects/echo.jpg", tag: "projects", alt: "ECHO", ratio: 1206 / 672 },
  { src: "/projects/echo-ad.jpg", video: "/projects/echo-ad.mp4", tag: "projects", alt: "ECHO trailer", ratio: 1280 / 720 },
  { src: "/projects/offshore-rig-1.jpg", video: "/projects/offshore-rig-1.mp4", tag: "projects", alt: "Quadruped with arm inspecting rig pipework in Isaac Sim", ratio: 848 / 480 },
  { src: "/projects/offshore-rig-2.jpg", video: "/projects/offshore-rig-2.mp4", tag: "projects", alt: "Inspection pass along offshore rig pipes", ratio: 832 / 464 },
  { src: "/projects/offshore-rig-3.jpg", video: "/projects/offshore-rig-3.mp4", tag: "projects", alt: "Robot fleet working across the offshore rig deck", ratio: 816 / 480 },
  { src: "/projects/cat-cycle-1.jpg", tag: "projects", alt: "The Cat Cycle casing", ratio: 1206 / 1577 },
  { src: "/projects/cat-cycle-4.jpg", tag: "projects", alt: "Presenting The Cat Cycle", ratio: 1100 / 779 },
  { src: "/projects/irrigation.jpg", tag: "projects", alt: "EPQ demo", ratio: 859 / 1400 },
  { src: "/projects/irrigation-wiring.jpg", tag: "projects", alt: "EPQ wiring", ratio: 827 / 620 },
  { src: "/projects/irrigation-oled.jpg", tag: "projects", alt: "EPQ irrigation system OLED face", ratio: 1400 / 848 },
  { src: "/projects/irrigation-flowchart.jpg", tag: "projects", alt: "EPQ irrigation system program flowchart", ratio: 1400 / 964 },
];

export const writing: { title: string; kind: string; year: string; summary: string; href: string; pdf: string }[] = [
  {
    title: "To what extent can AI improve diagnosis and patient care in cases of wet age-related macular degeneration?",
    kind: "HPQ essay",
    year: "2022",
    summary:
      "Wet AMD is treatable if it is caught early, but its symptoms often appear only once the damage is done. I looked at how deep learning on OCT scans could flag it up to six months sooner, and why patient trust and data transparency matter before the NHS adopts it.",
    href: "/writing/ai-wet-amd-diagnosis",
    pdf: "/writing/ai-wet-amd-diagnosis.pdf",
  },
];
