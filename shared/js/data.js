const events = [
  {
    id: 'hackathon', name: '24-Hour Hackathon', category: 'Technical', icon: 'Code2',
    fee: 800, team: true, type: 'hackathon', competitive: false,
    tagline: 'Build a working prototype for a sustainable future.',
    description: 'A 24-hour team challenge focused on AI and web development. Teams build a functional prototype addressing a sustainability problem, then present it to a judging panel.',
    objectives: ['Encourage rapid prototyping and teamwork', 'Apply AI and web technology to real sustainability problems', 'Develop presentation and product thinking skills'],
    eligibility: 'Teams of 2–4 students from any recognised college. At least one member must handle development. Cross-college teams are permitted with organizer approval.',
    rules: ['Teams must have 2–4 members.', 'All code must be written during the event window.', 'Open-source libraries are allowed with attribution.', 'Plagiarism or pre-built submissions lead to disqualification.', 'Teams must submit a repository link and presentation before the deadline.'],
    judging: ['Problem relevance and sustainability impact — 25%', 'Technical implementation — 30%', 'Creativity and originality — 20%', 'Working demonstration — 15%', 'Presentation and feasibility — 10%'],
    prizes: 'First prize and second prize will be announced by the organizers. Prize amounts are placeholder values pending confirmation.',
    submission: 'Upload source code (ZIP), a short presentation (PDF) and a demo video link through the Submissions page before 09:00 on Day 2.',
    schedule: 'Day 1 — reporting at 09:00, coding begins at 10:00. Day 2 — final submissions at 09:00, demos from 10:00.', venue: 'Main Innovation Lab (venue placeholder)'
  },
  {
    id: 'workshop', name: 'AI / Web Development Workshop', category: 'Technical', icon: 'BrainCircuit',
    fee: 100, team: false, type: 'workshop', competitive: false,
    tagline: 'A hands-on learning session with industry practitioners.',
    description: 'A guided workshop covering modern AI tooling and practical web development workflows. This is a learning activity, not a competition, and does not carry prizes.',
    objectives: ['Introduce practical AI-assisted development', 'Demonstrate a modern frontend workflow', 'Help students build a small working project'],
    eligibility: 'Open to all registered fest participants. Separate registration is required. Workshop seats are limited.',
    rules: ['Bring a laptop and charger.', 'Workshop registration is separate from competition packages.', 'Seats are confirmed only after payment verification.', 'This is a non-competitive activity and has no prizes.'],
    judging: [], prizes: 'Not applicable — this is a non-competitive workshop.',
    submission: 'No competitive submission required. Optional practice files may be shared by the instructor.',
    schedule: 'Day 1 — 11:00 to 14:00 (timing placeholder).', venue: 'Seminar Hall B (venue placeholder)'
  },
  {
    id: 'seminar', name: 'Student Seminar Competition', category: 'Technical', icon: 'Presentation',
    fee: 50, team: false, type: 'competition', competitive: true,
    tagline: 'Present a researched idea that moves sustainability forward.',
    description: 'Individual students present a well-researched seminar on technology and sustainability. Judges evaluate content, delivery and response to questions.',
    objectives: ['Build research and communication skills', 'Explore technology-driven sustainability solutions', 'Encourage evidence-based thinking'],
    eligibility: 'Individual entry for currently enrolled undergraduate or postgraduate students.',
    rules: ['Presentation duration is 8 minutes plus 2 minutes for questions.', 'Slides must be submitted before the deadline.', 'Content must be original and properly cited.', 'One entry per participant.'],
    judging: ['Research depth — 25%', 'Relevance to theme — 20%', 'Clarity of presentation — 25%', 'Visual quality — 15%', 'Q&A — 15%'],
    prizes: 'First and second prizes announced by organizers. Values are placeholders pending confirmation.',
    submission: 'Upload your slide deck as a PDF through the Submissions page.',
    schedule: 'Day 1 — 10:00 to 13:00 (slot placeholder).', venue: 'Seminar Hall A (venue placeholder)'
  },
  {
    id: 'aptitude', name: 'Aptitude Quiz', category: 'Technical', icon: 'Calculator',
    fee: 50, team: false, type: 'competition', competitive: true,
    tagline: 'Test your reasoning, logic and quantitative speed.',
    description: 'A timed aptitude challenge covering quantitative reasoning, logical deduction and verbal ability.',
    objectives: ['Sharpen analytical reasoning', 'Build competitive exam confidence', 'Encourage quick, accurate problem solving'],
    eligibility: 'Individual entry for enrolled students.',
    rules: ['No calculators or smart devices.', 'Late entrants will not receive extra time.', 'Answers must be marked on the provided sheet.', 'Tie-breakers will be resolved by a rapid-fire round.'],
    judging: ['Objective scoring based on correct answers', 'Tie-breaker round where required'],
    prizes: 'First and second prizes announced by organizers. Values are placeholders.',
    submission: 'No file submission required.',
    schedule: 'Day 1 — 14:00 to 15:00 (timing placeholder).', venue: 'Exam Hall 1 (venue placeholder)'
  },
  {
    id: 'dsa', name: 'DSA Quiz', category: 'Technical', icon: 'Binary',
    fee: 50, team: false, type: 'competition', competitive: true,
    tagline: 'Data structures, algorithms and problem-solving under pressure.',
    description: 'An individual quiz testing data structures, algorithms, complexity analysis and code reasoning.',
    objectives: ['Strengthen algorithmic fundamentals', 'Practise complexity analysis', 'Prepare for technical interviews'],
    eligibility: 'Individual entry for enrolled students.',
    rules: ['No internet or reference material.', 'Pseudocode is acceptable where specified.', 'Any form of collaboration leads to disqualification.'],
    judging: ['Objective scoring', 'Tie-breaker problem where required'],
    prizes: 'First and second prizes announced by organizers. Values are placeholders.',
    submission: 'No file submission required.',
    schedule: 'Day 2 — 10:00 to 11:00 (timing placeholder).', venue: 'Computer Lab 2 (venue placeholder)'
  },
  {
    id: 'photography', name: 'Photography', category: 'Non-Technical', icon: 'Camera',
    fee: 50, team: false, type: 'competition', competitive: true,
    tagline: 'Capture sustainability through a single frame.',
    description: 'Submit an original photograph interpreting the fest theme. Entries are judged on composition, story and technical quality.',
    objectives: ['Encourage visual storytelling', 'Highlight sustainability through photography', 'Develop observation skills'],
    eligibility: 'Individual entry. Basic editing is permitted; composites and AI-generated images are not.',
    rules: ['One original photograph per participant.', 'No watermarks or borders.', 'Basic colour and exposure edits are allowed.', 'AI-generated or downloaded images are disqualified.'],
    judging: ['Relevance to theme — 30%', 'Composition — 25%', 'Storytelling — 25%', 'Technical quality — 20%'],
    prizes: 'First and second prizes announced by organizers. Values are placeholders.',
    submission: 'Upload a JPEG or PNG image through the Submissions page.',
    schedule: 'Submission window: Day 1, 09:00 to 17:00.', venue: 'Online submission (venue not applicable)'
  },
  {
    id: 'poster', name: 'Poster Making', category: 'Non-Technical', icon: 'Palette',
    fee: 50, team: false, type: 'competition', competitive: true,
    tagline: 'Design a bold visual message for a better future.',
    description: 'Create an original poster on the sustainability theme. Entries may be digital or hand-drawn and must include a short concept note.',
    objectives: ['Communicate sustainability visually', 'Encourage design thinking', 'Build presentation skills'],
    eligibility: 'Individual entry. Digital and hand-drawn posters accepted.',
    rules: ['Original work only.', 'Include a 50-word concept note.', 'Digital entries must be submitted as PDF or PNG.', 'Hand-drawn entries must be photographed clearly.'],
    judging: ['Theme communication — 30%', 'Creativity — 25%', 'Visual hierarchy — 25%', 'Craft and finish — 20%'],
    prizes: 'First and second prizes announced by organizers. Values are placeholders.',
    submission: 'Upload your poster and concept note through the Submissions page.',
    schedule: 'Submission window: Day 1, 09:00 to 17:00.', venue: 'Online submission (venue not applicable)'
  },
  {
    id: 'treasure', name: 'Treasure Hunt', category: 'Non-Technical', icon: 'Map',
    fee: 50, team: false, type: 'competition', competitive: true,
    tagline: 'Follow the clues, solve the puzzle, reach the finish.',
    description: 'A campus-wide clue hunt combining observation, teamwork and quick thinking.',
    objectives: ['Encourage teamwork and campus exploration', 'Build problem-solving under time pressure', 'Create a fun, high-energy fest experience'],
    eligibility: 'Individual registration for the fest package. Team formation for the hunt will be announced on site.',
    rules: ['Stay within marked campus areas.', 'Do not tamper with or move clues.', 'Teams must stay together.', 'The organizers’ decision is final.'],
    judging: ['Fastest verified completion', 'Tie-breaker puzzle where required'],
    prizes: 'First and second prizes announced by organizers. Values are placeholders.',
    submission: 'No file submission required.',
    schedule: 'Day 2 — 14:00 to 16:00 (timing placeholder).', venue: 'Campus-wide, starting at Main Quad (placeholder)'
  },
  {
    id: 'rapidfire', name: 'Rapid Fire', category: 'Non-Technical', icon: 'Zap',
    fee: 50, team: false, type: 'competition', competitive: true,
    tagline: 'Quick questions. Faster answers. No second chances.',
    description: 'A fast-paced individual quiz across general knowledge, technology and current affairs.',
    objectives: ['Test quick recall', 'Build confidence under pressure', 'Encourage curiosity beyond the syllabus'],
    eligibility: 'Individual entry for enrolled students.',
    rules: ['No devices or notes.', 'Answers must be given within the time limit.', 'The quizmaster’s decision is final.'],
    judging: ['Points for correct answers', 'Negative marking policy to be announced on site'],
    prizes: 'First and second prizes announced by organizers. Values are placeholders.',
    submission: 'No file submission required.',
    schedule: 'Day 2 — 15:00 to 16:00 (timing placeholder).', venue: 'Seminar Hall A (venue placeholder)'
  },
  {
    id: 'reel', name: 'Reel Making', category: 'Non-Technical', icon: 'Clapperboard',
    fee: 50, team: false, type: 'competition', competitive: true,
    tagline: 'Tell a sustainability story in under 60 seconds.',
    description: 'Create a short vertical video that communicates a sustainability idea with creativity and clarity.',
    objectives: ['Build short-form storytelling skills', 'Promote sustainability awareness', 'Encourage creative editing'],
    eligibility: 'Individual entry. The reel must be original and under 60 seconds.',
    rules: ['Original footage only.', 'No copyrighted music unless licensed.', 'Maximum duration: 60 seconds.', 'Submit the final video file or an accessible link.'],
    judging: ['Story and message — 35%', 'Creativity — 25%', 'Editing and production — 20%', 'Audience engagement potential — 20%'],
    prizes: 'First and second prizes announced by organizers. Values are placeholders.',
    submission: 'Upload an MP4 file or paste a viewable link through the Submissions page.',
    schedule: 'Submission window: Day 1, 09:00 to 17:00.', venue: 'Online submission (venue not applicable)'
  }
]

const getEvent = (id) => events.find(e => e.id === id)
const studentCompetitions = events.filter(e => e.competitive)
const technicalEvents = events.filter(e => e.category === 'Technical')
const nonTechnicalEvents = events.filter(e => e.category === 'Non-Technical')

window.EVENTS = events;
window.getEvent = getEvent;
