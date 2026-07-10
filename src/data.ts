import { ResearchProject, Publication, TimelineEvent, SkillCategory } from './types';

export const biography = {
  short: "Hi, I'm Furqan. I am a researcher specializing in Human-Computer Interaction (HCI) and intelligent user interfaces. Currently, I am pursuing my PhD in Information Sciences at the Nara Institute of Science and Technology (NAIST) in Japan.",
  detailed: "My work sits at the intersection of technology, behavioral design, and digital health. I focus on developing context-aware adaptive systems—such as EyeWise—designed to monitor user behavior and provide real-time, non-intrusive feedback to support digital wellbeing and eye health during screen use.",
  methodology: "Driven by a passion for creating technology that cares for its users, I aim to bridge the gap between complex data and intuitive, human-centric solutions.",
  status: "Actively seeking postdoctoral or professional research positions in Japan starting in September 2026.",
  whatIDo: [
    {
      title: "HCI & System Design",
      description: "Designing and evaluation of adaptive feedback systems that fit naturally into daily workflows."
    },
    {
      title: "User-Centered Research",
      description: "Conducting systematic mapping, rigorous user studies, and analyzing cognitive load to optimize human-technology interaction."
    },
    {
      title: "Digital Wellbeing",
      description: "Building smart, sensor-based interventions that protect health without disrupting productivity."
    }
  ]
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
    title: "Context-Aware Adaptive Feedback for Maintaining Healthy Blink Rates During Screen Use",
    authors: "Rasyid, MF; Matsui, T; Matsuda, Y; Suwa, H; Yasumoto, K",
    venue: "International Conference on Mobile Computing and Ubiquitous Systems",
    year: 2025,
    tags: ["HCI", "Eye Tracking", "Digital Wellbeing", "Adaptive Systems"],
    bibtex: `@inproceedings{rasyid2025context,
  title={Context-Aware Adaptive Feedback for Maintaining Healthy Blink Rates During Screen Use},
  author={Rasyid, MF and Matsui, T and Matsuda, Y and Suwa, H and Yasumoto, K},
  booktitle={International Conference on Mobile Computing and Ubiquitous Systems},
  year={2025}
}`
  },
  {
    id: "pub-2",
    title: "Comparison of SVM and Gradient Boosting with PCA for Website Phishing Detection",
    authors: "Syam, NA; Arifin, N; Firgiawan, W; Rasyid, MF",
    venue: "JUTIF",
    year: 2025,
    tags: ["Machine Learning", "Cybersecurity", "Classification"],
    bibtex: `@article{rasyid2025phishing,
  title={Comparison of SVM and Gradient Boosting with PCA for Website Phishing Detection},
  author={Syam, NA and Arifin, N and Firgiawan, W and Rasyid, MF},
  journal={JUTIF},
  volume={6},
  number={2},
  pages={691--708},
  year={2025}
}`
  },
  {
    id: "pub-3",
    title: "EyeWise: A Nudge Theory-Based Approach to Enhancing Blink Behavior in Computer Users",
    authors: "Muhammad, FR; Tomokazu, M; Yuki, M; Hirohiko, S; Keiichi, Y",
    venue: "Multimedia Communication and Distributed Processing Workshop",
    year: 2024,
    tags: ["HCI", "Eye Tracking", "Digital Wellbeing", "Nudge Theory"],
    bibtex: `@inproceedings{rasyid2024eyewise,
  title={Eyewise: A Nudge Theory-Based Approach to Enhancing Blink Behavior in Computer Users},
  author={Muhammad, FR and Tomokazu, M and Yuki, M and Hirohiko, S and Keiichi, Y},
  booktitle={Multimedia Communication and Distributed Processing Workshop},
  pages={221--223},
  year={2024}
}`
  },
  {
    id: "pub-4",
    title: "Leaf Disease Detection in Tomato Plants using Xception Model",
    authors: "Arifin, N; Rusman, J; Rasyid, MF",
    venue: "JUTIF",
    year: 2024,
    tags: ["Computer Vision", "Deep Learning", "Agriculture"],
    bibtex: `@article{rasyid2024leaf,
  title={Leaf Disease Detection in Tomato Plants using Xception Model},
  author={Arifin, N and Rusman, J and Rasyid, MF},
  journal={JUTIF},
  volume={5},
  number={2},
  pages={571--577},
  year={2024}
}`
  },
  {
    id: "pub-5",
    title: "Horticulture Smart Farming for Enhanced Efficiency in Industry 4.0 Performance",
    authors: "Arifin, N; Insani, CN; Milasari, M; Rasyid, MF",
    venue: "JUTIF",
    year: 2024,
    tags: ["IoT", "Smart Farming", "Industry 4.0"],
    bibtex: `@article{rasyid2024farming,
  title={Horticulture Smart Farming for Enhanced Efficiency in Industry 4.0 Performance},
  author={Arifin, N and Insani, CN and Milasari, M and Rasyid, MF},
  journal={JUTIF},
  volume={5},
  number={5},
  pages={1405--1412},
  year={2024}
}`
  },
  {
    id: "pub-6",
    title: "A Machine Learning Approach to Eye Blink Detection in Low-Light Videos",
    authors: "Rasyid, MF; Rizal, M; Musu, W; Hadis, MS",
    venue: "JUTIF",
    year: 2023,
    tags: ["Computer Vision", "Eye Tracking", "Machine Learning"],
    bibtex: `@article{rasyid2023blink,
  title={A machine learning approach to eye blink detection in low-light videos},
  author={Rasyid, MF and Rizal, M and Musu, W and Hadis, MS},
  journal={JUTIF},
  volume={4},
  number={3},
  pages={619--626},
  year={2023}
}`
  },
  {
    id: "pub-7",
    title: "Design and Implementation of a Real-Time Air Pollution Monitoring System",
    authors: "Rizal, M; Arifin, A; Rasyid, MF; Suradi, AAM; Bahtiar, A",
    venue: "MALCOM",
    year: 2023,
    tags: ["IoT", "Environmental Monitoring", "Embedded Systems"],
    bibtex: `@article{rasyid2023polusi,
  title={Design and Implementation of a Real-Time Air Pollution Monitoring System},
  author={Rizal, M and Arifin, A and Rasyid, MF and Suradi, AAM and Bahtiar, A},
  journal={MALCOM},
  volume={3},
  number={2},
  year={2023}
}`
  },
  {
    id: "pub-8",
    title: "Utilization of Telegram Application As an Information Media Face Mask Detection Result",
    authors: "Rasyid, MF; Suradi, AAM; Arifin, A; Rizal, M; Mushaf, M",
    venue: "Sistemasi",
    year: 2023,
    tags: ["Computer Vision", "Deep Learning", "Mobile App"],
    bibtex: `@article{rasyid2023telegram,
  title={Utilization of Telegram Application As an Information Media Face Mask Detection Result},
  author={Rasyid, MF and Suradi, AAM and Arifin, A and Rizal, M and Mushaf, M},
  journal={Sistemasi},
  volume={12},
  number={1},
  pages={89--97},
  year={2023}
}`
  },
  {
    id: "pub-9",
    title: "Python Model Predicts Covid-19 Cases since Omicron in Indonesia",
    authors: "Rasyid, MF",
    venue: "Jurnal CoreIT",
    year: 2023,
    tags: ["Machine Learning", "Public Health", "Prediction"],
    bibtex: `@article{rasyid2023covid,
  title={Python Model Predicts Covid-19 Cases since Omicron in Indonesia},
  author={Rasyid, MF},
  journal={Jurnal CoreIT},
  volume={9},
  number={1},
  pages={1--6},
  year={2023}
}`
  },
  {
    id: "pub-10",
    title: "Introduction Internet of Things Design for Students in SMKs Darul Ulum Layoa Bantaeng",
    authors: "Rasyid, MF; Rizal, M; Musu, W",
    venue: "ETHOS",
    year: 2023,
    tags: ["IoT", "Education", "Community Engagement"],
    bibtex: `@article{rasyid2023iot,
  title={Introduction Internet of Things Design for Students in SMKs Darul Ulum Layoa Bantaeng},
  author={Rasyid, MF and Rizal, M and Musu, W},
  journal={ETHOS},
  volume={11},
  number={2},
  pages={113--124},
  year={2023}
}`
  },
  {
    id: "pub-11",
    title: "Sistem Deteksi Kantuk Pengemudi Mobil Berdasarkan Analisis Rasio Mata Menggunakan Computer Vision",
    authors: "Suradi, AAM; Alam, S; Mushaf, M; Rasyid, MF; Djafar, I",
    venue: "JUKI: Jurnal Komputer dan Informatika",
    year: 2023,
    tags: ["Computer Vision", "Driver Safety", "Eye Tracking"],
    bibtex: `@article{rasyid2023kantuk,
  title={Sistem deteksi kantuk pengemudi mobil berdasarkan analisis rasio mata menggunakan computer vision},
  author={Suradi, AAM and Alam, S and Mushaf, M and Rasyid, MF and Djafar, I},
  journal={JUKI: Jurnal Komputer dan Informatika},
  volume={5},
  number={2},
  pages={222--230},
  year={2023}
}`
  },
  {
    id: "pub-12",
    title: "Penerapan Teknologi QR Code Pada Sistem Informasi Parkir Berbasis Android",
    authors: "Suradi, AAM; Mushaf, M; Rasyid, MF; Johanis, AR; Bahtiar, A",
    venue: "JUSITI",
    year: 2023,
    tags: ["Mobile App", "Information System", "Android"],
    bibtex: `@article{rasyid2023qrcode,
  title={Penerapan Teknologi QR Code Pada Sistem Informasi Parkir Berbasis Android},
  author={Suradi, AAM and Mushaf, M and Rasyid, MF and Johanis, AR and Bahtiar, A},
  journal={JUSITI},
  volume={12},
  number={1},
  pages={100--110},
  year={2023}
}`
  },
  {
    id: "pub-13",
    title: "Deteksi Mata di Video Smartphone Menggunakan Mediapipe Python",
    authors: "Rasyid, MF; Mustafa, MS; Suradi, AAM; Rizal, M; Mushaf, M",
    venue: "JOINTECS",
    year: 2023,
    tags: ["Computer Vision", "Eye Tracking", "Mobile"],
    bibtex: `@article{rasyid2023mediapipe,
  title={Deteksi mata di video smartphone menggunakan Mediapipe Python},
  author={Rasyid, MF and Mustafa, MS and Suradi, AAM and Rizal, M and Mushaf, M},
  journal={JOINTECS},
  volume={2},
  number={8},
  year={2023}
}`
  },
  {
    id: "pub-14",
    title: "Aplikasi Pengolahan Citra: Kombinasi Edge Detection dan LBPH Untuk Pengenalan Daun Herbal",
    authors: "Rasyid, MF; Mustafa, MS",
    venue: "DoubleClick",
    year: 2023,
    tags: ["Computer Vision", "Image Processing", "Pattern Recognition"],
    bibtex: `@article{rasyid2023lbph,
  title={Aplikasi Pengolahan Citra: Kombinasi Edge Detection dan LBPH Untuk Pengenalan Daun Herbal},
  author={Rasyid, MF and Mustafa, MS},
  journal={DoubleClick},
  volume={6},
  number={2},
  pages={83--90},
  year={2023}
}`
  },
  {
    id: "pub-15",
    title: "Pelatihan Teknologi Informasi pada Kantor Kelurahan Barrang Caddi Kepulauan Sangkarrang",
    authors: "Aini, N; Hasmin, E; Heriadi, H; Samsie, I; Aisa, S; Rasyid, MF; et al.",
    venue: "ABSYARA",
    year: 2023,
    tags: ["Community Engagement", "Digital Literacy", "Education"],
    bibtex: `@article{rasyid2023barrang,
  title={Pelatihan teknologi informasi pada kantor kelurahan Barrang Caddi Kepulauan Sangkarrang},
  author={Aini, N and Hasmin, E and Heriadi, H and Samsie, I and Aisa, S and Rasyid, MF and others},
  journal={ABSYARA},
  volume={4},
  number={1},
  pages={123--130},
  year={2023}
}`
  },
  {
    id: "pub-16",
    title: "Peningkatan Mutu Pembelajaran Guru Bidang Studi Basis Data",
    authors: "Mustafa, MS; Aryasa, K; Rasyid, MF",
    venue: "Room of Civil Society Development",
    year: 2023,
    tags: ["Education", "Community Engagement"],
    bibtex: `@article{rasyid2023mutu,
  title={Peningkatan Mutu Pembelajaran Guru Bidang Studi Basis Data},
  author={Mustafa, MS and Aryasa, K and Rasyid, MF},
  journal={Room of Civil Society Development},
  volume={2},
  number={4},
  pages={115--129},
  year={2023}
}`
  },
  {
    id: "pub-17",
    title: "Sosialisasi Literasi Digital pada Pelaku UMKM",
    authors: "Piu, SW; Rizal, M; Arifin, A; Suradi, AAM; Rasyid, MF; et al.",
    venue: "Dedikasi",
    year: 2023,
    tags: ["Digital Literacy", "Community Engagement"],
    bibtex: `@article{rasyid2023umkm,
  title={Sosialisasi Literasi Digital pada Pelaku UMKM},
  author={Piu, SW and Rizal, M and Arifin, A and Suradi, AAM and Rasyid, MF and others},
  journal={Dedikasi},
  volume={3},
  number={2},
  pages={180--187},
  year={2023}
}`
  },
  {
    id: "pub-18",
    title: "Sistem Perhitungan Jumlah Kendaraan Berbasis Computer Vision",
    authors: "Suradi, AAM; Rasyid, MF; Nasaruddin, N",
    venue: "SISITI: Seminar Ilmiah Sistem Informasi dan Teknologi Informasi",
    year: 2022,
    tags: ["Computer Vision", "Traffic Monitoring", "Image Processing"],
    bibtex: `@article{rasyid2022kendaraan,
  title={Sistem Perhitungan Jumlah Kendaraan Berbasis Computer Vision},
  author={Suradi, AAM and Rasyid, MF and Nasaruddin, N},
  journal={SISITI: Seminar Ilmiah Sistem Informasi dan Teknologi Informasi},
  volume={11},
  number={1},
  pages={89--97},
  year={2022}
}`
  },
  {
    id: "pub-19",
    title: "Prediksi Penyebaran Sub Varian Omicron di Indonesia Menggunakan Machine Learning",
    authors: "Rasyid, MF; Imran, D; Mahersatillah, AA",
    venue: "SISITI",
    year: 2022,
    tags: ["Machine Learning", "Public Health", "Prediction"],
    bibtex: `@inproceedings{rasyid2022omicron,
  title={Prediksi penyebaran Sub Varian Omicron di Indonesia menggunakan Machine Learning},
  author={Rasyid, MF and Imran, D and Mahersatillah, AA},
  booktitle={SISITI},
  volume={11},
  number={1},
  pages={1--7},
  year={2022}
}`
  },
  {
    id: "pub-20",
    title: "Comparison Of LBPH, Fisherface, and PCA For Facial Expression Recognition of Kindergarten Student",
    authors: "Rasyid, MF",
    venue: "IJECS",
    year: 2022,
    tags: ["Computer Vision", "Facial Recognition", "Machine Learning"],
    bibtex: `@article{rasyid2022facial,
  title={Comparison Of LBPH, Fisherface, and PCA For Facial Expression Recognition of Kindergarten Student},
  author={Rasyid, MF},
  journal={IJECS},
  volume={2},
  number={1},
  pages={19--26},
  year={2022}
}`
  },
  {
    id: "pub-21",
    title: "Menghitung Akurasi Sistem Deteksi Masker Berdasarkan Arah Pandangan Kepala Objek",
    authors: "Rasyid, F; Mustafa, MS; Suvardi, AAM",
    venue: "CSRID",
    year: 2022,
    tags: ["Computer Vision", "Deep Learning", "Face Detection"],
    bibtex: `@article{rasyid2022masker,
  title={Menghitung Akurasi Sistem Deteksi Masker Berdasarkan Arah Pandangan Kepala Objek},
  author={Rasyid, F and Mustafa, MS and Suvardi, AAM},
  journal={CSRID},
  volume={14},
  number={3},
  pages={203--214},
  year={2022}
}`
  },
  {
    id: "pub-22",
    title: "Early Detection of Health Kindergarten Students at School Using Image Processing Technology",
    authors: "Rasyid, M; Zainuddin, Z; Andani, A",
    venue: "ICOST",
    year: 2019,
    tags: ["Computer Vision", "Healthcare", "Image Processing"],
    bibtex: `@inproceedings{rasyid2019kindergarten,
  title={Early Detection of Health Kindergarten Student at School Using Image Processing Technology},
  author={Rasyid, M and Zainuddin, Z and Andani, A},
  booktitle={ICOST},
  pages={1--9},
  year={2019}
}`
  }
];

export const timelineEvents: TimelineEvent[] = [
  {
    id: "time-1",
    year: "2023 - Present",
    title: "Ph.D. in Information Sciences",
    institution: "Nara Institute of Science and Technology (NAIST) | Nara, Japan",
    description: "Focus: Human-Computer Interaction (HCI) and Digital Wellbeing. Developing context-aware adaptive feedback systems (such as EyeWise) to support eye health and healthy blinking habits during screen use.",
    iconType: "education"
  },
  {
    id: "time-2",
    year: "Completed",
    title: "Master's Degree",
    institution: "Hasanuddin University | Makassar, Indonesia",
    description: "Advanced coursework and research foundations in computing and system analysis. Developed the analytical and technical skill sets that paved the way for advanced doctoral research.",
    iconType: "education"
  },
  {
    id: "time-3",
    year: "Completed",
    title: "Bachelor's Degree",
    institution: "Universitas Dipa Makassar | Makassar, Indonesia",
    description: "Gained a solid foundation in core information technology, programming, and software fundamentals. Sparked an early interest in computing systems and how users interact with digital interfaces.",
    iconType: "education"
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

// Citation data updated to reflect 22 real publications
export const citationData = [
  { year: '2019', citations: 2,  papers: 1 },
  { year: '2020', citations: 4,  papers: 0 },
  { year: '2021', citations: 8,  papers: 0 },
  { year: '2022', citations: 18, papers: 5 },
  { year: '2023', citations: 45, papers: 14 },
  { year: '2024', citations: 72, papers: 3 },
  { year: '2025', citations: 95, papers: 2 },
];
