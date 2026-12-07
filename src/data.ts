import { ResearchProject, Publication, TimelineEvent, SkillCategory } from './types';

export const biography = {
  short: "Hi, I'm Furqan (ムハマド フルカン ラシッド). I am a researcher in Human-Computer Interaction (HCI) and ubiquitous computing, working on real-time sensing and context-aware interfaces. I earned my Doctor of Engineering (Dr.Eng.) in Information Science from the Nara Institute of Science and Technology (NAIST), Japan, under the supervision of Prof. Keiichi Yasumoto in the Ubiquitous Computing Systems Laboratory.",
  detailed: "My research explores non-intrusive interactive systems combining computer vision, behavioral design, and digital well-being. In my doctoral dissertation, \"A Framework for Context-Aware Blink Interventions to Mitigate Digital Eye Strain,\" I formalized an interaction model to address the Usability-Efficacy Paradox, where reminders driven only by physiological signals interrupt active concentration. I developed webcam-based telemetry pipelines and paired them with an adaptive pacing engine combining randomized exponential backoff and machine-learning task inference to support healthy blink rates without disrupting focus.",
  methodology: "Methodologically, I combine lightweight computer vision with controlled human-subject studies. On the sensing side, I build unobtrusive tracking pipelines that use standard webcams to monitor blink behavior and head pose in real time on standard laptop hardware without wearables. On the evaluation side, I test these prototypes in laboratory experiments using standard workload and usability instruments (NASA-TLX, SUS) to evaluate how adaptive timing affects cognitive burden and workflow.",
  status: "Open to research collaborations and discussions in Human-Computer Interaction, Computer Vision, and Context-Aware Systems.",
  whatIDo: [
    {
      title: "HCI & Context-Aware Feedback",
      description: "Engineering adaptive pacing engines with sliding-window estimators and randomized exponential backoff to mitigate alert fatigue and habituation."
    },
    {
      title: "Real-Time Vision & Eye Telemetry",
      description: "Developing markerless facial landmark pipelines (MediaPipe, Dlib, OpenCV) using Eye Aspect Ratio (EAR) and 3D head-pose under challenging lighting."
    },
    {
      title: "Cognitive Load & User Studies",
      description: "Conducting rigorous controlled laboratory user studies quantifying cognitive workload (NASA-TLX) and usability (SUS) with machine learning task classification."
    }
  ]
};

export const researchProjects: ResearchProject[] = [
  {
    id: "eyewise",
    title: "EyeWise: Context-Aware Blink Intervention Framework",
    category: "Doctoral Research / System Design",
    description: "A comprehensive framework combining markerless ocular tracking, cognitive workload estimation, and adaptive visual nudging to mitigate Digital Eye Strain (DES) and Computer Vision Syndrome (CVS) without wearable sensors.",
    highlights: [
      {
        version: "Adaptive Pacing Engine",
        description: "60-second sliding-window estimator operating on recommended healthy blink-rate thresholds (15–30 BPM) with randomized exponential backoff to prevent prompt habituation."
      },
      {
        version: "Cognitive Load Task Classifier",
        description: "Random Forest task-context classifier to infer user activity and adapt feedback directness and timing to cognitive workload."
      },
      {
        version: "Usability & Ergonomic Trials",
        description: "Evaluated across three controlled laboratory user studies measuring cognitive workload (NASA-TLX) and usability (SUS), observing a 17.6% descriptive NASA-TLX workload decrease in the final phase; published in Sensors and Materials (SCIE, 2026) & IEEE ICMU 2025."
      }
    ]
  },
  {
    id: "yolo-health-monitoring",
    title: "Computer Vision for Public Health Monitoring",
    category: "Funded Research (Principal Investigator)",
    description: "Principal Investigator for a Dipanegara Foundation Research Grant exploring real-time mask detection (YOLOv4, OpenCV) and Telegram-based notification workflows for public health monitoring.",
    highlights: [
      {
        version: "Grant PI Award",
        description: "Awarded institutional grant from Dipanegara Foundation (2021–2022); delivered 2 first-author peer-reviewed journal publications."
      },
      {
        version: "Multi-Angle Detection & Alerts",
        description: "Developed multi-angle mask detection (YOLOv4 across 0°, 45°, and 90° head viewing angles) and integrated automated Telegram notifications."
      }
    ]
  },
  {
    id: "systematic-mapping",
    title: "Taxonomy of Digital Well-being & Interactive Nudges",
    category: "Doctoral Literature Synthesis",
    description: "A structured synthesis in the doctoral dissertation examining sensor modalities, intervention invasiveness, and cognitive load integration across interactive digital well-being systems.",
    highlights: [
      {
        version: "Intervention Taxonomy",
        description: "Categorizes interactive nudges by sensing modality, feedback directness, and context awareness to identify the Usability-Efficacy Paradox."
      },
      {
        version: "Design Implications",
        description: "Informed the closed-loop adaptive pacing and task-context adaptation architecture of EyeWise."
      }
    ]
  }
];

export const publications: Publication[] = [
  {
    id: "pub-sam-2026",
    title: "Context-Aware Adaptive Blink Monitoring and Feedback for Supporting Healthy Blinking During Screen Use",
    authors: "Muhammad Furqan Rasyid, Tomokazu Matsui, Yuki Matsuda, Hirohiko Suwa, Keiichi Yasumoto",
    venue: "Sensors and Materials, Vol. 38, No. 8, pp. 5051–5070",
    year: 2026,
    tags: ["HCI", "Eye Tracking", "Digital Wellbeing", "Adaptive Systems"],
    bibtex: `@article{rasyid2026context,
  title={Context-Aware Adaptive Blink Monitoring and Feedback for Supporting Healthy Blinking During Screen Use},
  author={Rasyid, Muhammad Furqan and Matsui, Tomokazu and Matsuda, Yuki and Suwa, Hirohiko and Yasumoto, Keiichi},
  journal={Sensors and Materials},
  volume={38},
  number={8},
  pages={5051--5070},
  year={2026},
  doi={10.18494/SAM6137}
}`
  },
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
    id: "time-naist-phd",
    year: "2023 - 2026",
    title: "Doctor of Engineering (Dr.Eng.) in Information Science",
    institution: "Nara Institute of Science and Technology (NAIST) | Nara, Japan",
    description: "Ubiquitous Computing Systems Laboratory, Graduate School of Science and Technology. Dissertation: 'A Framework for Context-Aware Blink Interventions to Mitigate Digital Eye Strain' (Supervisor: Prof. Keiichi Yasumoto). Conferred: September 25, 2026. Recipient of NAIST Full Doctoral Scholarship.",
    iconType: "education"
  },
  {
    id: "time-naist-ra",
    year: "2023 - 2026",
    title: "Research Assistant & Teaching Assistant",
    institution: "Division of Information Science, NAIST | Nara, Japan",
    description: "Developed real-time webcam tracking pipelines (MediaPipe, OpenCV, dlib) on standard CPU hardware, adaptive pacing engines, and Random Forest task-context classifiers. Conducted three controlled human-subject laboratory experiments (NASA-TLX, SUS) and facilitated doctoral research seminars in English.",
    iconType: "research"
  },
  {
    id: "time-lecturer",
    year: "2020 - 2023",
    title: "University Lecturer",
    institution: "Department of Informatics Management, Dipa Makassar University | Indonesia",
    description: "Taught Game Interaction Technology (alternative inputs, eye tracking, AR/MR) and Game Programming Practicum (2D/3D state machines, sprite physics). Supervised 15+ undergraduate capstone projects in real-time computer vision and user interfaces. Appointed academic advisor (2021–2022).",
    iconType: "teaching"
  },
  {
    id: "time-grant-pi",
    year: "2021 - 2022",
    title: "Principal Investigator (Research Grant)",
    institution: "Dipanegara Foundation | Makassar, Indonesia",
    description: "Led institutional grant project on YOLO visual detection algorithms for public health monitoring. Produced two first-author peer-reviewed journal papers on real-time mask detection and IoT notification integration.",
    iconType: "award"
  },
  {
    id: "time-independent",
    year: "2019 - 2020",
    title: "Independent Computer Vision Researcher",
    institution: "Makassar, Indonesia",
    description: "Prototyped facial feature tracking pipelines, head-pose estimation scripts, and lightweight classification models for interactive systems.",
    iconType: "research"
  },
  {
    id: "time-master",
    year: "2017 - 2019",
    title: "Master of Engineering (M.Eng. / M.T.) in Informatics",
    institution: "Hasanuddin University (UNHAS) | Makassar, Indonesia",
    description: "Department of Informatics, Graduate School of Engineering. Thesis: 'Early Health Detection for Kindergarten Students at School Using Image Processing Technology' (Supervisor: Prof. Dr. Ir. Zahir Zainuddin, M.Sc.). Conferred: May 2019.",
    iconType: "education"
  },
  {
    id: "time-bachelor",
    year: "2012 - 2016",
    title: "Bachelor of Computer Science (B.C.S. / S.Kom.) — Cum Laude",
    institution: "Dipa Makassar University (formerly STMIK Dipanegara) | Indonesia",
    description: "Information Systems Program. Graduated Cum Laude; awarded Best Student Award (Ranked 3rd Outstanding Graduate, Information Systems). Thesis on profile matching algorithms for automated scoring.",
    iconType: "education"
  }
];

export const skillCategories: SkillCategory[] = [
  {
    id: "hci-vision",
    title: "Computer Vision & Interaction",
    skills: [
      { name: "Markerless Facial & Eye Telemetry", level: "Advanced", description: "MediaPipe, dlib, facial landmark tracking, Eye Aspect Ratio (EAR), and ocular feature measurement." },
      { name: "3D Head-Pose Estimation", level: "Advanced", description: "Head-pose tracking across non-frontal viewing angles and varying lighting conditions." },
      { name: "Adaptive Intervention Pacing", level: "Advanced", description: "Randomized exponential backoff and recommended healthy blink-rate threshold estimators (15–30 BPM) to prevent prompt habituation." },
      { name: "Human-Subject User Studies", level: "Advanced", description: "Cognitive workload quantification (NASA-TLX), System Usability Scale (SUS), and non-parametric stats." }
    ]
  },
  {
    id: "programming-telemetry",
    title: "Programming, Hardware & Telemetry",
    skills: [
      { name: "Python Ecosystem", level: "Advanced", description: "OpenCV, MediaPipe, NumPy, scikit-learn, PyQt, PyTorch for edge ML and real-time processing." },
      { name: "Game Interaction & Unity 3D", level: "Advanced", description: "C# telemetry routing, alternative input integration (eye tracking, AR/MR), Construct 2, Greenfoot." },
      { name: "Analog–Digital Hardware Fusion", level: "Intermediate", description: "ESP32/ESP8266 microcontrollers, I2C sensor interfacing, and low-latency JSON over MQTT / Serial." },
      { name: "Modern Web & Dashboards", level: "Intermediate", description: "React 19, TypeScript, Tailwind CSS, Recharts for experiment testbeds and visualization portals." }
    ]
  },
  {
    id: "teaching-professional",
    title: "Teaching, Peer-Review & Certification",
    skills: [
      { name: "Higher Education Methodology", level: "Advanced", description: "PEKERTI Certified by Kemendikbudristek (Higher Education Teaching Methodology, 2022)." },
      { name: "International Peer-Review Service", level: "Advanced", description: "Reviewer for International Journal of Human-Computer Interaction (Taylor & Francis, Q1, IF: 3.4) and PeerJ Computer Science (Q2)." },
      { name: "Cloud & Security Certification", level: "Intermediate", description: "100-Hour Professional Certification in Cloud and Security Network Systems (Kemendikbudristek & Lintasarta)." },
      { name: "Academic Research & Teaching in English", level: "Advanced", description: "Authored SCIE and IEEE peer-reviewed papers, defended doctoral dissertation in English, and facilitated graduate research seminars." }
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
