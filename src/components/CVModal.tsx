import { motion, AnimatePresence } from 'motion/react';
import { X, Mail, Globe, MapPin, Printer, Download, Award, FileText, Briefcase, GraduationCap } from 'lucide-react';

interface CVModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CVModal({ isOpen, onClose }: CVModalProps) {
  const handlePrint = () => {
    window.print();
  };

  const handleDownloadText = () => {
    const cvText = `
=========================================
M. FURQAN RASYID - ACADEMIC CV
=========================================
Email: muhammadfurqan218@gmail.com
Institution: Nara Institute of Science and Technology (NAIST)
Location: Nara, Japan

-----------------------------------------
EDUCATION
-----------------------------------------
PhD Candidate in Information Sciences (2023 - Present)
Nara Institute of Science and Technology (NAIST), Nara, Japan
- Dissertation Topic: Context-Aware Blink Monitoring and Feedback
- Advisor: Professor of Human-Computer Interaction Laboratory

Master of Engineering in Computer Science (2021 - 2023)
Graduate School of Engineering
- GPA: 3.92/4.00
- Focused on Computer Vision, Blink Kinematics, and Edge ML

-----------------------------------------
RESEARCH EXPERIENCE
-----------------------------------------
Graduate Researcher (2023 - Present)
HCI Laboratory, NAIST
- Lead design and implementation of EyeWise Systems (1.1 & 2.0).
- Conducted controlled user studies evaluating eye fatigue and cognitive load.
- Analyzed physiological signals using Python, PyTorch, and OpenCV.

Research Intern (2024)
Kyoto Research Institute of Well-being Technologies
- Engineered high-precision gaze tracking pipelines on standard webcams.
- Integrated adaptive feedback mechanics inside office productivity tool suites.

-----------------------------------------
KEY PUBLICATIONS
-----------------------------------------
1. M. Furqan Rasyid, et al. "Context-aware Adaptive Blink Monitoring and Feedback for Supporting Healthy Blinking during Screen Use." Sensors and Materials journal, 2024.
2. M. Furqan Rasyid, et al. "A Systematic Literature Mapping of Sensor-Based Interventions for Digital Eye Strain." IEEE Transactions on Human-Machine Systems (Under Review, 2025).

-----------------------------------------
AWARDS & FELLOWSHIPS
-----------------------------------------
- NAIST Research Assistant Fellowship (2023 - 2026)
- Best Paper Nominee, International Symposium on Digital Well-being (2024)
- Dean's List for Academic Excellence, Master's Program (2023)
    `;

    const blob = new Blob([cvText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'M_Furqan_Rasyid_CV.txt';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-100 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-primary/40 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="relative w-full max-w-4xl max-h-[90vh] bg-white text-gray-900 rounded-lg shadow-2xl overflow-hidden flex flex-col border border-gray-200"
          >
            {/* Header / Actions */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 bg-gray-50 shrink-0 print:hidden">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-primary" />
                <span className="font-sans font-semibold text-lg text-primary">Academic Curriculum Vitae</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrint}
                  className="p-2 text-gray-600 hover:text-primary hover:bg-gray-100 rounded-md transition-colors flex items-center gap-1.5 text-sm font-medium"
                  title="Print CV"
                >
                  <Printer className="w-4 h-4" />
                  <span className="hidden sm:inline">Print / Save PDF</span>
                </button>
                <button
                  onClick={handleDownloadText}
                  className="p-2 text-gray-600 hover:text-primary hover:bg-gray-100 rounded-md transition-colors flex items-center gap-1.5 text-sm font-medium"
                  title="Download as Text"
                >
                  <Download className="w-4 h-4" />
                  <span className="hidden sm:inline">Download CV</span>
                </button>
                <div className="w-[1px] h-6 bg-gray-300 mx-1 hidden sm:block" />
                <button
                  onClick={onClose}
                  className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-200 rounded-full transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Scrollable CV content */}
            <div className="flex-grow overflow-y-auto p-8 sm:p-12 print:p-0 print:overflow-visible">
              <div className="max-w-3xl mx-auto" id="cv-print-area">
                {/* CV Header */}
                <div className="border-b-2 border-primary pb-6 mb-8">
                  <h1 className="font-display text-4xl font-bold text-primary tracking-tight mb-2">M. Furqan Rasyid</h1>
                  <p className="font-sans text-lg text-gray-600 font-medium mb-4">PhD Candidate in Information Sciences</p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-gray-500 font-mono">
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-gray-400 shrink-0" />
                      <span>muhammadfurqan218@gmail.com</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Globe className="w-4 h-4 text-gray-400 shrink-0" />
                      <span>naist.jp/hci-lab/rasyid</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-gray-400 shrink-0" />
                      <span>NAIST, Nara, Japan</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Award className="w-4 h-4 text-gray-400 shrink-0" />
                      <span>HCI Researcher</span>
                    </div>
                  </div>
                </div>

                {/* CV Main Grid */}
                <div className="space-y-8 text-sm leading-relaxed text-gray-700">
                  {/* Summary */}
                  <div>
                    <h2 className="font-sans text-xs uppercase font-bold tracking-wider text-primary border-b border-gray-200 pb-1 mb-3">Professional Summary</h2>
                    <p className="text-gray-600">
                      Researcher specialized in Human-Computer Interaction (HCI) and digital well-being. Passionate about designing robust, lightweight, context-aware sensor technologies and adaptive human-centric computing to improve user physical health and mitigate visual fatigue in modern high-performance environments.
                    </p>
                  </div>

                  {/* Education */}
                  <div>
                    <h2 className="font-sans text-xs uppercase font-bold tracking-wider text-primary border-b border-gray-200 pb-1 mb-4 flex items-center gap-1.5">
                      <GraduationCap className="w-4 h-4" /> Education
                    </h2>
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between items-start font-sans font-semibold text-gray-900 mb-0.5">
                          <h3>PhD Candidate in Information Sciences</h3>
                          <span className="text-gray-500 font-mono text-xs">2023 - Present</span>
                        </div>
                        <p className="text-primary font-medium">Nara Institute of Science and Technology (NAIST), Japan</p>
                        <p className="text-gray-500 mt-1">
                          Dissertation focus: Context-aware eye-blink monitoring architectures and non-intrusive feedback loops.
                        </p>
                      </div>

                      <div>
                        <div className="flex justify-between items-start font-sans font-semibold text-gray-900 mb-0.5">
                          <h3>Master of Engineering in Computer Science</h3>
                          <span className="text-gray-500 font-mono text-xs">2021 - 2023</span>
                        </div>
                        <p className="text-primary font-medium">Graduate School of Engineering, Japan</p>
                        <p className="text-gray-500 mt-1">
                          Thesis: Velocity Tracking and Classification of Eye Blinks via Lightweight Local CNNs (GPA: 3.92/4.00).
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Experience */}
                  <div>
                    <h2 className="font-sans text-xs uppercase font-bold tracking-wider text-primary border-b border-gray-200 pb-1 mb-4 flex items-center gap-1.5">
                      <Briefcase className="w-4 h-4" /> Experience
                    </h2>
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between items-start font-sans font-semibold text-gray-900 mb-0.5">
                          <h3>Graduate Researcher</h3>
                          <span className="text-gray-500 font-mono text-xs">2023 - Present</span>
                        </div>
                        <p className="text-primary font-medium">Human-Computer Interaction Laboratory, NAIST</p>
                        <ul className="list-disc pl-4 mt-2 space-y-1 text-gray-600">
                          <li>Designed EyeWise 1.1 and 2.0 prototypes utilizing local camera-based sensing.</li>
                          <li>Conducted controlled user trials with 40+ participants utilizing professional eye-trackers and EEG telemetry.</li>
                          <li>Developed custom Python, PyTorch, and OpenCV algorithms for real-time blink analysis.</li>
                        </ul>
                      </div>

                      <div>
                        <div className="flex justify-between items-start font-sans font-semibold text-gray-900 mb-0.5">
                          <h3>Research Intern</h3>
                          <span className="text-gray-500 font-mono text-xs">2024</span>
                        </div>
                        <p className="text-primary font-medium">Kyoto Research Institute of Well-being Technologies</p>
                        <ul className="list-disc pl-4 mt-2 space-y-1 text-gray-600">
                          <li>Accelerated blink landmark detection speeds by 25% on lightweight consumer monitors.</li>
                          <li>Assisted in formatting standard product guidelines for commercial office software integration.</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Publications */}
                  <div>
                    <h2 className="font-sans text-xs uppercase font-bold tracking-wider text-primary border-b border-gray-200 pb-1 mb-4">Selected Publications</h2>
                    <div className="space-y-3 font-sans">
                      <div className="p-3 bg-gray-50 rounded border border-gray-150">
                        <p className="font-semibold text-gray-900 text-xs">
                          M. Furqan Rasyid, et al. "Context-aware Adaptive Blink Monitoring and Feedback for Supporting Healthy Blinking during Screen Use."
                        </p>
                        <p className="text-gray-500 mt-1">
                          Accepted in <span className="text-primary font-medium italic">Sensors and Materials journal</span>, 2024.
                        </p>
                      </div>

                      <div className="p-3 bg-gray-50 rounded border border-gray-150">
                        <p className="font-semibold text-gray-900 text-xs">
                          M. Furqan Rasyid, et al. "A Systematic Literature Mapping of Sensor-Based Interventions for Digital Eye Strain."
                        </p>
                        <p className="text-gray-500 mt-1">
                          Under review in <span className="text-gray-700 italic">IEEE Transactions on Human-Machine Systems</span>, 2025.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Skills */}
                  <div>
                    <h2 className="font-sans text-xs uppercase font-bold tracking-wider text-primary border-b border-gray-200 pb-1 mb-4">Core Strengths</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
                      <div>
                        <span className="font-bold text-gray-900 block mb-1">Research Areas</span>
                        <p className="text-gray-600">Human-Computer Interaction (HCI), Computer Vision Syndrome (CVS), Eye-Blink Dynamics, Cognitive Load Sensing, Physiological Computing.</p>
                      </div>
                      <div>
                        <span className="font-bold text-gray-900 block mb-1">Technical Stacks</span>
                        <p className="text-gray-600">Python (PyTorch, OpenCV, Pandas, NumPy, Scikit-learn), C/C++, MATLAB, React/TS for dashboard interfaces, Git, LaTeX, SPSS.</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Print Only Footer */}
                <div className="hidden print:block mt-12 pt-4 border-t border-gray-300 text-center text-xs text-gray-400 font-mono">
                  Academic CV of M. Furqan Rasyid • Generated on June 24, 2026 • naist.jp/hci-lab/rasyid
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
