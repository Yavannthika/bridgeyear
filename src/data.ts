import { Category, QuizProfile, QuizQuestion, Track } from './types';

export const categories: Category[] = [
  {
    id: 'after-class-10',
    badge: '10',
    title: 'After Class 10th',
    subtitle: 'Streams, diplomas, and first direction choices',
    description: 'Explore stream decisions, diploma options, and practical next steps after Class 10.',
    stageHint: 'Paths for Class 10 students',
  },
  {
    id: 'after-class-12',
    badge: '12',
    title: 'After Class 12th',
    subtitle: 'Degrees, entrance routes, and career alignment',
    description: 'Find degree options, entrance paths, and career tracks after Class 12.',
    stageHint: 'Paths for Class 12 students',
  },
  {
    id: 'post-graduation',
    badge: 'PG',
    title: 'Post Graduation',
    subtitle: 'Higher studies, specialization, and career tracks',
    description: 'Plan higher studies, specialisations, and advanced career switches.',
    stageHint: 'Paths for graduates and postgraduates',
  },
  {
    id: 'entrance-exams',
    badge: 'EX',
    title: 'Entrance Exams',
    subtitle: 'Exam strategy, syllabus, and attempt planning',
    description: 'Break down major national and state entrance exams into clear preparation steps.',
    stageHint: 'Paths for exam-focused students',
  },
  {
    id: 'other-courses',
    badge: 'SK',
    title: 'Other Courses',
    subtitle: 'Skill-based pathways and short-term certifications',
    description: 'Learn about short courses and skill-first careers that can start quickly.',
    stageHint: 'Paths for skill builders',
  },
  {
    id: 'bank-civil',
    badge: 'BC',
    title: 'Bank & Civil Services',
    subtitle: 'Government exam routes and preparation structure',
    description: 'Explore banking, civil service, and other stable government career routes.',
    stageHint: 'Paths for government job aspirants',
  },
  {
    id: 'ssc',
    badge: 'SC',
    title: 'SSC',
    subtitle: 'Staff selection commission paths',
    description: 'Understand SSC posts, exam stages, and preparation timelines.',
    stageHint: 'Paths for SSC aspirants',
  },
  {
    id: 'prep-support',
    badge: 'PR',
    title: 'Preparation Support',
    subtitle: 'Study plans, resources, and mentorship',
    description: 'Get structure for studies, mock practice, and mentorship support.',
    stageHint: 'Paths for learners seeking guidance',
  },
];

export const quizProfiles: QuizProfile[] = [
  {
    id: 'logical-thinker',
    title: 'The Logical Thinker',
    traits: ['Analytical', 'Systematic', 'Data-driven'],
    summary:
      'You prefer structured thinking, clear rules, and problem solving backed by facts. Careers with systems, data, engineering, or finance usually fit you well.',
    recommendedCategoryIds: ['after-class-12', 'entrance-exams', 'bank-civil'],
    accent: '#2F6B8A',
  },
  {
    id: 'creative-explorer',
    title: 'The Creative Explorer',
    traits: ['Innovative', 'Visual', 'Expressive'],
    summary:
      'You respond to ideas, design, storytelling, and variety. You will likely do best in fields that reward imagination and original thinking.',
    recommendedCategoryIds: ['after-class-12', 'other-courses', 'prep-support'],
    accent: '#B85C38',
  },
  {
    id: 'people-person',
    title: 'The People Person',
    traits: ['Empathetic', 'Communicative', 'Leadership-minded'],
    summary:
      'You are energised by human connection, teamwork, and influence. Careers with people-facing work, guidance, or service will probably suit you.',
    recommendedCategoryIds: ['after-class-12', 'other-courses', 'prep-support'],
    accent: '#1E8A70',
  },
  {
    id: 'organiser',
    title: 'The Organiser',
    traits: ['Methodical', 'Reliable', 'Process-driven'],
    summary:
      'You like order, checklists, and dependable outcomes. Roles with systems, administration, and responsibility will feel natural to you.',
    recommendedCategoryIds: ['bank-civil', 'ssc', 'prep-support'],
    accent: '#6A5B9A',
  },
];

export const tracks: Track[] = [
  {
    id: 'science-engineering',
    categoryId: 'after-class-12',
    title: 'Science to Engineering',
    summary: 'A route from science subjects to B.Tech and technical careers.',
    tags: ['2-4 years', 'After 12th', 'Science'],
    duration: '4 years',
    eligibility: 'Class 12 with Physics, Chemistry, and Mathematics',
    overview:
      'This path suits students who want technical depth, problem solving, and strong job opportunities across software, core engineering, and product roles.',
    steps: ['Choose PCM in Class 11-12', 'Prepare for JEE or state exams', 'Join a B.Tech or B.E. program', 'Specialise with internships and projects', 'Apply for jobs or higher studies'],
    exams: ['JEE Main', 'JEE Advanced', 'BITSAT', 'State CET'],
    colleges: [
      { name: 'IIT Delhi', location: 'New Delhi' },
      { name: 'NIT Trichy', location: 'Tamil Nadu' },
      { name: 'BITS Pilani', location: 'Rajasthan' },
    ],
    salary: 'Entry level: 4-8 LPA, senior: 20+ LPA',
    relatedTrackIds: ['science-data', 'computer-apps'],
    accent: '#0D3B5C',
    icon: '🛠️',
  },
  {
    id: 'science-data',
    categoryId: 'after-class-12',
    title: 'Data Science and Analytics',
    summary: 'Use numbers, software, and insights to solve business problems.',
    tags: ['3 years', 'After 12th', 'Maths'],
    duration: '3-4 years',
    eligibility: 'Class 12 with Maths preferred',
    overview:
      'A practical path for students who like logic, patterns, and applying technology to real-world decision making.',
    steps: ['Build comfort with maths and statistics', 'Study computer basics', 'Choose analytics or data-focused degree', 'Learn Python, SQL, and dashboards', 'Apply to internships and analyst roles'],
    exams: ['CUET', 'IPMAT', 'College entrance tests'],
    colleges: [
      { name: 'IIT Madras', location: 'Chennai' },
      { name: 'Christ University', location: 'Bengaluru' },
      { name: 'NMIMS', location: 'Mumbai' },
    ],
    salary: 'Entry level: 5-10 LPA, senior: 20+ LPA',
    relatedTrackIds: ['science-engineering', 'banking-careers'],
    accent: '#145A7A',
    icon: '📊',
  },
  {
    id: 'computer-apps',
    categoryId: 'other-courses',
    title: 'Computer Applications',
    summary: 'A flexible route into software, support, and technology operations.',
    tags: ['Skill-first', 'Tech', 'Flexible'],
    duration: '1-3 years',
    eligibility: 'Open to Class 12 or graduates',
    overview:
      'This path is ideal for students who want a practical computer-based career without committing immediately to heavy engineering specialisation.',
    steps: ['Learn core computer skills', 'Choose BCA or a certification route', 'Build projects and GitHub work', 'Learn databases and web basics', 'Apply for internships or MCA'],
    exams: ['CUET', 'University entrance tests'],
    colleges: [
      { name: 'Symbiosis Institute', location: 'Pune' },
      { name: 'Delhi University', location: 'Delhi' },
      { name: 'Christ University', location: 'Bengaluru' },
    ],
    salary: 'Entry level: 3-6 LPA, senior: 15+ LPA',
    relatedTrackIds: ['science-engineering', 'career-support'],
    accent: '#2B8A8A',
    icon: '💻',
  },
  {
    id: 'business-management',
    categoryId: 'after-class-12',
    title: 'Business and Management',
    summary: 'Management degrees and commerce-led career options.',
    tags: ['Commerce', 'After 12th', 'Leadership'],
    duration: '3-4 years',
    eligibility: 'Class 12 from any stream, commerce is common',
    overview:
      'Students who enjoy leadership, planning, communication, and business thinking often find this pathway a strong fit.',
    steps: ['Study commerce or any stream with good scores', 'Prepare for BBA or management entrance exams', 'Build communication and internship experience', 'Choose specialisation later', 'Move into MBA or job roles'],
    exams: ['CUET', 'IPMAT', 'NPAT', 'SET'],
    colleges: [
      { name: 'NMIMS', location: 'Mumbai' },
      { name: 'Shaheed Sukhdev College', location: 'Delhi' },
      { name: 'Christ University', location: 'Bengaluru' },
    ],
    salary: 'Entry level: 3-7 LPA, senior: 18+ LPA',
    relatedTrackIds: ['banking-careers', 'civil-services'],
    accent: '#1A6A8A',
    icon: '📈',
  },
  {
    id: 'design-media',
    categoryId: 'other-courses',
    title: 'Design and Media',
    summary: 'Creative work across design, content, and digital media.',
    tags: ['Creative', 'Portfolio', 'Flexible'],
    duration: '1-4 years',
    eligibility: 'Open to Class 12 or graduates',
    overview:
      'This track suits students who think visually, enjoy storytelling, and want a portfolio-driven career path with room for originality.',
    steps: ['Build visual taste and software skills', 'Choose design or media education', 'Create portfolio pieces regularly', 'Take internships and freelance work', 'Apply to studios, agencies, or product teams'],
    exams: ['NID DAT', 'NIFT', 'UCEED'],
    colleges: [
      { name: 'NID Ahmedabad', location: 'Gujarat' },
      { name: 'NIFT Delhi', location: 'Delhi' },
      { name: 'MIT Institute', location: 'Pune' },
    ],
    salary: 'Entry level: 3-8 LPA, senior: 15+ LPA',
    relatedTrackIds: ['arts-communication', 'career-support'],
    accent: '#B85C38',
    icon: '🎨',
  },
  {
    id: 'arts-communication',
    categoryId: 'after-class-12',
    title: 'Arts and Communication',
    summary: 'Degrees in literature, media, journalism, and public communication.',
    tags: ['Arts', 'Writing', 'Communication'],
    duration: '3 years',
    eligibility: 'Class 12 from any stream',
    overview:
      'A strong choice if you like writing, speaking, society, and storytelling. It opens doors to media, content, teaching, and public-facing roles.',
    steps: ['Choose strong language subjects', 'Build writing and speaking practice', 'Explore journalism or liberal arts degrees', 'Create a portfolio of work', 'Apply for internships or post-graduation'],
    exams: ['CUET', 'College entrance tests'],
    colleges: [
      { name: 'Ashoka University', location: 'Haryana' },
      { name: 'Lady Shri Ram College', location: 'Delhi' },
      { name: 'St. Xavier\'s College', location: 'Mumbai' },
    ],
    salary: 'Entry level: 2.5-6 LPA, senior: 12+ LPA',
    relatedTrackIds: ['design-media', 'civil-services'],
    accent: '#8B5E3C',
    icon: '✍️',
  },
  {
    id: 'medical-healthcare',
    categoryId: 'after-class-12',
    title: 'Medical and Healthcare',
    summary: 'Medicine, allied health, and patient-focused careers.',
    tags: ['NEET', 'Science', 'Service'],
    duration: '4-6 years',
    eligibility: 'Class 12 with Biology and Science subjects',
    overview:
      'This route is for students who want to help people directly and are prepared for disciplined study and professional training.',
    steps: ['Take PCB in Class 11-12', 'Prepare for NEET', 'Choose MBBS, BDS, or allied health', 'Complete internships and clinical learning', 'Enter practice or specialisation'],
    exams: ['NEET UG', 'AIIMS-style entrance paths', 'State medical tests'],
    colleges: [
      { name: 'AIIMS Delhi', location: 'Delhi' },
      { name: 'CMC Vellore', location: 'Tamil Nadu' },
      { name: 'KMC Manipal', location: 'Karnataka' },
    ],
    salary: 'Entry level: 4-12 LPA, senior: 25+ LPA',
    relatedTrackIds: ['nursing-allied-health', 'career-support'],
    accent: '#1E8A70',
    icon: '🏥',
  },
  {
    id: 'nursing-allied-health',
    categoryId: 'other-courses',
    title: 'Nursing and Allied Health',
    summary: 'Patient care, lab work, and healthcare support roles.',
    tags: ['Healthcare', 'Service', 'Practical'],
    duration: '1-4 years',
    eligibility: 'Class 12 with Science or health-specific course',
    overview:
      'A practical route into the healthcare system for students who prefer direct service and stable demand.',
    steps: ['Choose relevant science foundation', 'Study nursing or allied health course', 'Complete clinical practice', 'Build certifications and experience', 'Apply to hospitals or clinics'],
    exams: ['State nursing entrance tests', 'University entrance tests'],
    colleges: [
      { name: 'AIIMS Nursing', location: 'Delhi' },
      { name: 'Manipal College', location: 'Karnataka' },
      { name: 'Apollo Institutes', location: 'Various' },
    ],
    salary: 'Entry level: 2.5-5 LPA, senior: 10+ LPA',
    relatedTrackIds: ['medical-healthcare', 'career-support'],
    accent: '#0B6A4E',
    icon: '🩺',
  },
  {
    id: 'banking-careers',
    categoryId: 'bank-civil',
    title: 'Banking Careers',
    summary: 'Public and private banking exam routes with stable progression.',
    tags: ['Government', 'Finance', 'Exam'],
    duration: '1-3 years',
    eligibility: 'Graduation usually required for most roles',
    overview:
      'Banking roles reward consistency, attention to detail, and exam preparation. They are often attractive for students wanting structured careers.',
    steps: ['Complete graduation or equivalent', 'Prepare for prelims and mains', 'Practise reasoning, quant, and English', 'Clear interviews and document checks', 'Join as officer or clerk'],
    exams: ['IBPS PO', 'IBPS Clerk', 'SBI PO', 'RBI Assistant'],
    colleges: [
      { name: 'N/A', location: 'Exam-focused route' },
      { name: 'N/A', location: 'Exam-focused route' },
      { name: 'N/A', location: 'Exam-focused route' },
    ],
    salary: 'Entry level: 4-8 LPA, senior: 15+ LPA',
    relatedTrackIds: ['civil-services', 'ssc-careers'],
    accent: '#2F6B8A',
    icon: '🏦',
  },
  {
    id: 'civil-services',
    categoryId: 'bank-civil',
    title: 'Civil Services',
    summary: 'IAS, IPS, and allied services with long-term public impact.',
    tags: ['UPSC', 'Government', 'Leadership'],
    duration: '1-4 years',
    eligibility: 'Graduation required',
    overview:
      'Civil service preparation is a serious long-term commitment that suits students who are disciplined, informed, and motivated by public service.',
    steps: ['Finish graduation', 'Build strong reading habits', 'Prepare for prelims, mains, and interview', 'Stay consistent with notes and revision', 'Enter service and training'],
    exams: ['UPSC CSE', 'State PSC', 'CAPF'],
    colleges: [
      { name: 'LBSNAA', location: 'Uttarakhand' },
      { name: 'Various universities', location: 'India' },
      { name: 'Online prep', location: 'Everywhere' },
    ],
    salary: 'Entry level: 7-10 LPA, senior: 20+ LPA',
    relatedTrackIds: ['banking-careers', 'ssc-careers'],
    accent: '#1A6A8A',
    icon: '⚖️',
  },
  {
    id: 'ssc-careers',
    categoryId: 'ssc',
    title: 'SSC Careers',
    summary: 'Government posts through SSC examinations.',
    tags: ['SSC', 'Stable', 'Competitive'],
    duration: '1-2 years',
    eligibility: 'Graduation or Class 12 depending on post',
    overview:
      'SSC routes are popular because they offer clear exam stages, predictable schedules, and many post types across departments.',
    steps: ['Confirm target SSC post', 'Study quant, reasoning, and English', 'Attempt mock tests regularly', 'Clear tiered selection process', 'Join the allotted department'],
    exams: ['SSC CGL', 'SSC CHSL', 'SSC MTS', 'SSC GD'],
    colleges: [
      { name: 'Government postings', location: 'All India' },
      { name: 'Training centers', location: 'Statewise' },
      { name: 'N/A', location: 'Exam-focused route' },
    ],
    salary: 'Entry level: 3-7 LPA, senior: 12+ LPA',
    relatedTrackIds: ['civil-services', 'banking-careers'],
    accent: '#6A5B9A',
    icon: '🧾',
  },
  {
    id: 'career-support',
    categoryId: 'prep-support',
    title: 'Preparation Support Plans',
    summary: 'Study plans, routines, mentorship, and revision systems.',
    tags: ['Guidance', 'Routine', 'Mentorship'],
    duration: 'Flexible',
    eligibility: 'Anyone who wants structure',
    overview:
      'This track is not a career by itself, but it is essential for people who need a stronger plan, discipline, and guidance before a major exam or choice.',
    steps: ['Assess current habits', 'Choose a weekly schedule', 'Set milestones and revision loops', 'Use mock tests and check-ins', 'Review progress and adjust'],
    exams: ['Any exam', 'Any admission route'],
    colleges: [
      { name: 'Self-guided', location: 'Everywhere' },
      { name: 'Mentor-led', location: 'Online and local' },
      { name: 'Study groups', location: 'Flexible' },
    ],
    salary: 'Outcome depends on target track',
    relatedTrackIds: ['science-engineering', 'civil-services'],
    accent: '#145A7A',
    icon: '📚',
  },
];

export const quizQuestions: QuizQuestion[] = [
  {
    id: 'q1',
    kind: 'choice',
    prompt: 'When faced with a hard problem, what is your first instinct?',
    options: [
      { id: 'research', label: 'Research and read about it', scores: { 'logical-thinker': 3, 'creative-explorer': 0, 'people-person': 0, organiser: 2 } },
      { id: 'ask', label: 'Ask someone who knows', scores: { 'logical-thinker': 0, 'creative-explorer': 0, 'people-person': 3, organiser: 1 } },
      { id: 'try', label: 'Try and figure it out yourself', scores: { 'logical-thinker': 2, 'creative-explorer': 1, 'people-person': 0, organiser: 2 } },
      { id: 'delay', label: 'Avoid it until necessary', scores: { 'logical-thinker': 0, 'creative-explorer': 0, 'people-person': 0, organiser: 0 } },
    ],
  },
  {
    id: 'q2',
    kind: 'rating',
    prompt: 'How much do you enjoy working with numbers?',
    leftLabel: 'Not at all',
    rightLabel: 'Very much',
    options: [
      { id: '1', label: '1', scores: { 'logical-thinker': 0, 'creative-explorer': 0, 'people-person': 0, organiser: 0 } },
      { id: '2', label: '2', scores: { 'logical-thinker': 1, 'creative-explorer': 0, 'people-person': 0, organiser: 1 } },
      { id: '3', label: '3', scores: { 'logical-thinker': 2, 'creative-explorer': 0, 'people-person': 0, organiser: 1 } },
      { id: '4', label: '4', scores: { 'logical-thinker': 3, 'creative-explorer': 0, 'people-person': 0, organiser: 2 } },
      { id: '5', label: '5', scores: { 'logical-thinker': 4, 'creative-explorer': 0, 'people-person': 0, organiser: 3 } },
    ],
  },
  {
    id: 'q3',
    kind: 'choice',
    prompt: 'Which task feels most satisfying?',
    options: [
      { id: 'build', label: 'Building something practical', scores: { 'logical-thinker': 2, 'creative-explorer': 1, 'people-person': 0, organiser: 2 } },
      { id: 'design', label: 'Designing a visual concept', scores: { 'logical-thinker': 0, 'creative-explorer': 4, 'people-person': 0, organiser: 0 } },
      { id: 'support', label: 'Helping a person directly', scores: { 'logical-thinker': 0, 'creative-explorer': 0, 'people-person': 4, organiser: 0 } },
      { id: 'plan', label: 'Planning the steps and timeline', scores: { 'logical-thinker': 1, 'creative-explorer': 0, 'people-person': 1, organiser: 4 } },
    ],
  },
  {
    id: 'q4',
    kind: 'rating',
    prompt: 'How comfortable are you speaking in front of a group?',
    leftLabel: 'Not comfortable',
    rightLabel: 'Very comfortable',
    options: [
      { id: '1', label: '1', scores: { 'logical-thinker': 0, 'creative-explorer': 0, 'people-person': 0, organiser: 1 } },
      { id: '2', label: '2', scores: { 'logical-thinker': 0, 'creative-explorer': 0, 'people-person': 1, organiser: 1 } },
      { id: '3', label: '3', scores: { 'logical-thinker': 1, 'creative-explorer': 1, 'people-person': 2, organiser: 1 } },
      { id: '4', label: '4', scores: { 'logical-thinker': 1, 'creative-explorer': 1, 'people-person': 3, organiser: 1 } },
      { id: '5', label: '5', scores: { 'logical-thinker': 0, 'creative-explorer': 2, 'people-person': 4, organiser: 0 } },
    ],
  },
  {
    id: 'q5',
    kind: 'choice',
    prompt: 'Which class project would you enjoy most?',
    options: [
      { id: 'experiment', label: 'Running an experiment or lab demo', scores: { 'logical-thinker': 4, 'creative-explorer': 0, 'people-person': 0, organiser: 1 } },
      { id: 'poster', label: 'Making a presentation or poster', scores: { 'logical-thinker': 0, 'creative-explorer': 3, 'people-person': 1, organiser: 0 } },
      { id: 'debate', label: 'Leading a debate or discussion', scores: { 'logical-thinker': 0, 'creative-explorer': 0, 'people-person': 4, organiser: 1 } },
      { id: 'schedule', label: 'Creating a timeline and checklist', scores: { 'logical-thinker': 1, 'creative-explorer': 0, 'people-person': 1, organiser: 4 } },
    ],
  },
  {
    id: 'q6',
    kind: 'rating',
    prompt: 'How much do you like strict routines and deadlines?',
    leftLabel: 'I avoid them',
    rightLabel: 'I thrive on them',
    options: [
      { id: '1', label: '1', scores: { 'logical-thinker': 0, 'creative-explorer': 1, 'people-person': 0, organiser: 0 } },
      { id: '2', label: '2', scores: { 'logical-thinker': 1, 'creative-explorer': 1, 'people-person': 0, organiser: 1 } },
      { id: '3', label: '3', scores: { 'logical-thinker': 2, 'creative-explorer': 1, 'people-person': 0, organiser: 2 } },
      { id: '4', label: '4', scores: { 'logical-thinker': 2, 'creative-explorer': 0, 'people-person': 0, organiser: 3 } },
      { id: '5', label: '5', scores: { 'logical-thinker': 1, 'creative-explorer': 0, 'people-person': 0, organiser: 4 } },
    ],
  },
  {
    id: 'q7',
    kind: 'choice',
    prompt: 'Which environment sounds best to you?',
    options: [
      { id: 'lab', label: 'A lab, workshop, or technical setting', scores: { 'logical-thinker': 4, 'creative-explorer': 0, 'people-person': 0, organiser: 1 } },
      { id: 'studio', label: 'A studio or creative space', scores: { 'logical-thinker': 0, 'creative-explorer': 4, 'people-person': 0, organiser: 0 } },
      { id: 'community', label: 'A team working with people', scores: { 'logical-thinker': 0, 'creative-explorer': 0, 'people-person': 4, organiser: 1 } },
      { id: 'office', label: 'An office with clear process', scores: { 'logical-thinker': 1, 'creative-explorer': 0, 'people-person': 1, organiser: 4 } },
    ],
  },
  {
    id: 'q8',
    kind: 'rating',
    prompt: 'How much do you enjoy creating new ideas or visuals?',
    leftLabel: 'Low interest',
    rightLabel: 'High interest',
    options: [
      { id: '1', label: '1', scores: { 'logical-thinker': 0, 'creative-explorer': 0, 'people-person': 0, organiser: 0 } },
      { id: '2', label: '2', scores: { 'logical-thinker': 0, 'creative-explorer': 1, 'people-person': 0, organiser: 0 } },
      { id: '3', label: '3', scores: { 'logical-thinker': 0, 'creative-explorer': 2, 'people-person': 0, organiser: 0 } },
      { id: '4', label: '4', scores: { 'logical-thinker': 0, 'creative-explorer': 3, 'people-person': 0, organiser: 0 } },
      { id: '5', label: '5', scores: { 'logical-thinker': 0, 'creative-explorer': 4, 'people-person': 0, organiser: 0 } },
    ],
  },
  {
    id: 'q9',
    kind: 'choice',
    prompt: 'What kind of feedback do you prefer?',
    options: [
      { id: 'data', label: 'Data and facts', scores: { 'logical-thinker': 4, 'creative-explorer': 0, 'people-person': 0, organiser: 1 } },
      { id: 'stories', label: 'Stories and inspiration', scores: { 'logical-thinker': 0, 'creative-explorer': 3, 'people-person': 1, organiser: 0 } },
      { id: 'team', label: 'Supportive team feedback', scores: { 'logical-thinker': 0, 'creative-explorer': 0, 'people-person': 4, organiser: 1 } },
      { id: 'steps', label: 'Clear steps and checklists', scores: { 'logical-thinker': 1, 'creative-explorer': 0, 'people-person': 0, organiser: 4 } },
    ],
  },
  {
    id: 'q10',
    kind: 'rating',
    prompt: 'How comfortable are you with competition and exams?',
    leftLabel: 'Low comfort',
    rightLabel: 'Very comfortable',
    options: [
      { id: '1', label: '1', scores: { 'logical-thinker': 0, 'creative-explorer': 1, 'people-person': 0, organiser: 0 } },
      { id: '2', label: '2', scores: { 'logical-thinker': 1, 'creative-explorer': 0, 'people-person': 0, organiser: 1 } },
      { id: '3', label: '3', scores: { 'logical-thinker': 2, 'creative-explorer': 0, 'people-person': 0, organiser: 2 } },
      { id: '4', label: '4', scores: { 'logical-thinker': 3, 'creative-explorer': 0, 'people-person': 0, organiser: 3 } },
      { id: '5', label: '5', scores: { 'logical-thinker': 4, 'creative-explorer': 0, 'people-person': 0, organiser: 4 } },
    ],
  },
  {
    id: 'q11',
    kind: 'choice',
    prompt: 'Which story feels most like you?',
    options: [
      { id: 'engineer', label: 'I enjoy solving machines or tech problems', scores: { 'logical-thinker': 4, 'creative-explorer': 0, 'people-person': 0, organiser: 1 } },
      { id: 'artist', label: 'I enjoy expressing ideas visually or creatively', scores: { 'logical-thinker': 0, 'creative-explorer': 4, 'people-person': 0, organiser: 0 } },
      { id: 'leader', label: 'I enjoy guiding and supporting people', scores: { 'logical-thinker': 0, 'creative-explorer': 0, 'people-person': 4, organiser: 1 } },
      { id: 'planner', label: 'I enjoy organising things into a clear system', scores: { 'logical-thinker': 1, 'creative-explorer': 0, 'people-person': 1, organiser: 4 } },
    ],
  },
  {
    id: 'q12',
    kind: 'rating',
    prompt: 'How much do you want a stable, process-driven career?',
    leftLabel: 'Not a priority',
    rightLabel: 'Very important',
    options: [
      { id: '1', label: '1', scores: { 'logical-thinker': 0, 'creative-explorer': 0, 'people-person': 0, organiser: 0 } },
      { id: '2', label: '2', scores: { 'logical-thinker': 1, 'creative-explorer': 0, 'people-person': 0, organiser: 1 } },
      { id: '3', label: '3', scores: { 'logical-thinker': 1, 'creative-explorer': 0, 'people-person': 0, organiser: 2 } },
      { id: '4', label: '4', scores: { 'logical-thinker': 2, 'creative-explorer': 0, 'people-person': 0, organiser: 3 } },
      { id: '5', label: '5', scores: { 'logical-thinker': 1, 'creative-explorer': 0, 'people-person': 0, organiser: 4 } },
    ],
  },
];

export function getCategoryById(categoryId: string) {
  return categories.find((category) => category.id === categoryId);
}

export function getTracksForCategory(categoryId: string) {
  return tracks.filter((track) => track.categoryId === categoryId);
}

export function getTrackById(trackId: string) {
  return tracks.find((track) => track.id === trackId);
}

export function getQuizProfile(profileId: string | null | undefined) {
  return quizProfiles.find((profile) => profile.id === profileId) ?? quizProfiles[0];
}

export function getRecommendedTracks(profileId: string | null | undefined) {
  const profile = getQuizProfile(profileId);
  const recommendations = profile.recommendedCategoryIds
    .flatMap((categoryId) => getTracksForCategory(categoryId))
    .slice(0, 3);

  if (recommendations.length > 0) {
    return recommendations;
  }

  return tracks.slice(0, 3);
}

export function getStageLabel(stage: string | null | undefined) {
  switch (stage) {
    case 'class-10':
      return 'Class 10';
    case 'class-12':
      return 'Class 12';
    case 'after-class-10':
      return 'After Class 10';
    case 'after-class-12':
      return 'After Class 12';
    case 'graduate':
      return 'Graduate';
    case 'working-professional':
      return 'Working Professional';
    default:
      return 'Not set';
  }
}

export function getStreamLabel(stream: string | null | undefined) {
  switch (stream) {
    case 'science':
      return 'Science & Technology';
    case 'commerce':
      return 'Commerce & Business';
    case 'arts':
      return 'Arts & Humanities';
    case 'medical':
      return 'Medical & Health';
    case 'law':
      return 'Law & Governance';
    default:
      return 'Not sure yet';
  }
}
