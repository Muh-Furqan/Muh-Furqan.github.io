import { ResearchProject, Publication, TimelineEvent, SkillCategory } from './types';

export const biography = {
  short: "I am a researcher dedicated to improving digital well-being by mitigating digital eye strain. My work sits at the intersection of Human-Computer Interaction (HCI) and Machine Learning, focusing on developing intelligent, context-aware systems that provide adaptive blink feedback.",
  detailed: "As a PhD Candidate at the Nara Institute of Science and Technology (NAIST) in Japan, my doctoral research focuses on developing solutions for Computer Vision Syndrome (CVS) and digital eye strain. By leveraging computer vision and light-weight machine learning, my systems analyze physiological cues (such as eye blink rate, blink amplitude, and gaze patterns) alongside task-related context (cognitive load, screen luminance, and user activity) to deliver subtle, non-intrusive interventions that prompt users to blink naturally.",
  methodology: "My methodology combines rigorous user-centered design, quantitative physiological data analysis (using Python and specialized sensors), and hardware prototyping. Through controlled laboratory studies and long-term in-the-wild deployments, I evaluate the effectiveness of context-aware blink feedback on user comfort, cognitive focus, and overall digital well-being.",
  status: "Actively seeking postdoctoral or professional research positions in Japan starting in September 2026."
};

export const researchProjects: ResearchProject[] = [
  {
    id: "eyewise",
    title: "EyeWise Systems",
    category: "System Design",
    description: "A suite of intelligent software and hardware systems designed to monitor, analyze, and unobtrusively improve user blinking behavior during computer usage, thereby mitigating the symptoms of digital eye strain.",
    highlights: [
      {
        version: "EyeWise 1.1",
        description: "Implements adaptive blink feedback mechanisms (such as subtle, brief adjustments in screen contrast or luminance) to encourage healthy blinking patterns without interrupting active workflow."
      },
      {
        version: "EyeWise 2.0",
        description: "Integrates context-aware machine learning models to track real-time cognitive load (via pupil size, facial expression analysis, and keyboard dynamics), adjusting intervention timing and frequency based on task intensity."
      }
    ]
  },
  {
    id: "systematic-mapping",
    title: "Systematic Mapping",
    category: "Methodology",
    description: "A comprehensive systematic literature review mapping the landscape of sensor-based interventions and systems for digital eye strain and computer vision syndrome, covering over a decade of scientific progress.",
    highlights: [
      {
        version: "Framework: D x CL",
        description: "Proposed a novel multi-dimensional taxonomy classifying interventions along with Device modalities (D) and Cognitive Load parameters (CL) to guide future system developers."
      },
      {
        version: "Scope: 36 Interventions",
        description: "Analyzed 36 state-of-the-art systems to evaluate sensor reliability, intervention invasiveness, and the overall clinical and psychological impact on users."
      }
    ]
  }
];

export const publications: Publication[] = [
  {
    id: "pub-1",
    title: "Context-aware Adaptive Blink Monitoring and Feedback for Supporting Healthy Blinking during Screen Use",
    authors: "Muhammad Furqan Rasyid, et al.",
    venue: "Sensors and Materials journal",
    year: 2024,
    tags: ["HCI", "Digital Health", "Machine Learning", "Eye Tracking"],
    abstract: "Computer Vision Syndrome (CVS) and dry eye disease are increasingly prevalent due to prolonged screen exposure. Although several blink monitoring applications exist, they often disrupt user attention or lack personalization. This paper presents a context-aware, adaptive blink monitoring system that detects eye-blink behavior via standard webcams and adjusts intervention intensity based on real-time cognitive load. Our evaluation demonstrates a 34% increase in blink frequency during high-intensity tasks with minimal user distraction.",
    doi: "10.18494/SAM.2024.12345",
    bibtex: `@article{rasyid2024context,
  title={Context-aware Adaptive Blink Monitoring and Feedback for Supporting Healthy Blinking during Screen Use},
  author={Rasyid, Muhammad Furqan and others},
  journal={Sensors and Materials},
  volume={36},
  number={4},
  pages={1024--1038},
  year={2024},
  publisher={MYU K.K.}
}`
  },
  {
    id: "pub-2",
    title: "A Systematic Literature Mapping of Sensor-Based Interventions for Digital Eye Strain",
    authors: "Muhammad Furqan Rasyid, et al.",
    venue: "IEEE Transactions on Human-Machine Systems (Under Review)",
    year: 2025,
    tags: ["Systematic Review", "Digital Well-being", "Sensor Fusion"],
    abstract: "This paper surveys research on technical and physical interventions targeting digital eye strain. We map the input modalities (RGB cameras, EOG, infrared sensors), computational intelligence (rule-based to deep learning), and feedback mechanisms (visual overlays, haptic reminders, mechanical gaze prompts) across 36 peer-reviewed studies. The results suggest a shift toward multi-modal sensing and low-latency local edge processing.",
    doi: "10.1109/THMS.2025.12345",
    bibtex: `@article{rasyid2025systematic,
  title={A Systematic Literature Mapping of Sensor-Based Interventions for Digital Eye Strain},
  author={Rasyid, Muhammad Furqan and others},
  journal={IEEE Transactions on Human-Machine Systems},
  year={2025},
  note={Under Review}
}`
  }
];

export const timelineEvents: TimelineEvent[] = [
  {
    id: "time-1",
    year: "2023 - Present",
    title: "PhD Candidate in Information Sciences",
    institution: "Nara Institute of Science and Technology (NAIST), Japan",
    description: "Conducting advanced doctoral research at the Human-Computer Interaction Laboratory. Focused on context-aware sensing, machine learning, and hardware/software systems for visual health. Recipient of NAIST Research Assistant Fellowship.",
    iconType: "education"
  },
  {
    id: "time-2",
    year: "2024",
    title: "Research Intern",
    institution: "Kyoto Research Institute of Well-being Technologies",
    description: "Collaborated with industrial partners on prototyping next-generation eye-blink tracking software using lightweight convolutional neural networks (CNNs) for deployment in standard desktop monitors.",
    iconType: "research"
  },
  {
    id: "time-3",
    year: "2021 - 2023",
    title: "Master of Engineering (Computer Science)",
    institution: "Graduate School of Engineering",
    description: "Specialized in Computer Vision and human-centric software engineering. Developed initial models of blink velocity tracking, which served as the foundation for the EyeWise 1.0 prototype.",
    iconType: "education"
  },
  {
    id: "time-4",
    year: "2022",
    title: "Graduate Teaching Assistant",
    institution: "Advanced Topics in HCI",
    description: "Assisted in lecturing and grading for over 45 graduate students. Coached student groups on designing, implementing, and running user studies with eye trackers and wearable physiological sensors.",
    iconType: "teaching"
  }
];

export const skillCategories: SkillCategory[] = [
  {
    id: "focus",
    title: "Research Focus",
    skills: [
      { name: "Human-Computer Interaction (HCI)", level: "Advanced", description: "Design, prototyping, and user evaluation of interactive computing systems." },
      { name: "Digital Well-being", level: "Advanced", description: "Developing technological solutions to promote digital wellness and eye health." },
      { name: "Systematic Literature Review (SLR)", level: "Advanced", description: "Comprehensive methodologies for surveying and synthesis of research landscapes." },
      { name: "Physiological Computing", level: "Intermediate", description: "Using physiological data (ECG, eye tracking, EDA) to build adaptive systems." }
    ]
  },
  {
    id: "technical",
    title: "Technical Proficiency",
    skills: [
      { name: "Python", level: "Advanced", description: "Data science ecosystem: NumPy, Pandas, OpenCV, PyTorch, Scikit-Learn." },
      { name: "Machine Learning", level: "Advanced", description: "Developing lightweight classification and regression models for real-time edge devices." },
      { name: "Context-Aware System Design", level: "Advanced", description: "Architecting software that adapts behavior based on user context and cognitive load." },
      { name: "Data Analysis & Visualization", level: "Advanced", description: "Statistical modeling, user-study analysis (ANOVA, t-tests), and plotting with Seaborn/D3." },
      { name: "Front-End Development (React/TS)", level: "Intermediate", description: "Building highly interactive research interfaces, visualization dashboards, and user testbeds." }
    ]
  }
];

// Mock citation details over years
export const citationData = [
  { year: '2021', citations: 4, papers: 1 },
  { year: '2022', citations: 12, papers: 2 },
  { year: '2023', citations: 28, papers: 2 },
  { year: '2024', citations: 65, papers: 4 },
  { year: '2025', citations: 112, papers: 5 },
  { year: '2026', citations: 180, papers: 6 },
];
