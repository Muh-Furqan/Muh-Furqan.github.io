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
Ph.D. in Information Sciences (2023 - Present)
Nara Institute of Science and Technology (NAIST), Nara, Japan
- Focus: Human-Computer Interaction (HCI) and Digital Wellbeing.
- Research Topic: Context-Aware Adaptive Feedback for Maintaining Healthy Blink Rates.

Master's Degree (Completed)
Hasanuddin University, Makassar, Indonesia
- Focus: Advanced computing, system analysis, and research methodologies.

Bachelor's Degree (Completed)
Universitas Dipa Makassar, Makassar, Indonesia
- Focus: Information technology, programming, and software engineering.

-----------------------------------------
RESEARCH INTERESTS
-----------------------------------------
Human-Computer Interaction (HCI), Digital Wellbeing, Computer Vision,
Machine Learning, Eye Tracking, Intelligent User Interfaces.

-----------------------------------------
SELECTED PUBLICATIONS
-----------------------------------------
1. Rasyid, MF; Matsui, T; Matsuda, Y; Suwa, H; Yasumoto, K. "Context-Aware Adaptive Feedback for Maintaining Healthy Blink Rates During Screen Use." International Conference on Mobile Computing and Ubiquitous Systems, 2025.
2. Muhammad, FR; Tomokazu, M; Yuki, M; Hirohiko, S; Keiichi, Y. "EyeWise: A Nudge Theory-Based Approach to Enhancing Blink Behavior in Computer Users." Multimedia Communication and Distributed Processing Workshop, 2024.
3. Rasyid, MF; Rizal, M; Musu, W; Hadis, MS. "A Machine Learning Approach to Eye Blink Detection in Low-Light Videos." JUTIF, 2023.
4. Suradi, AAM; Alam, S; Mushaf, M; Rasyid, MF; Djafar, I. "Sistem Deteksi Kantuk Pengemudi Mobil Berdasarkan Analisis Rasio Mata Menggunakan Computer Vision." JUKI, 2023.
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
                      <span>github.com/Muh-Furqan</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-gray-400 shrink-0" />
                      <span>NAIST, Nara, Japan</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Award className="w-4 h-4 text-gray-400 shrink-0" />
                      <span>HCI &amp; Intelligent UI Researcher</span>
                    </div>
                  </div>
                </div>

                {/* CV Main Grid */}
                <div className="space-y-8 text-sm leading-relaxed text-gray-700">
                  {/* Summary */}
                  <div>
                    <h2 className="font-sans text-xs uppercase font-bold tracking-wider text-primary border-b border-gray-200 pb-1 mb-3">Professional Summary</h2>
                    <p className="text-gray-600">
                      Researcher specializing in Human-Computer Interaction (HCI) and intelligent user interfaces. Passionate about designing context-aware adaptive systems that support digital wellbeing, physical eye health, and optimized human-technology interaction.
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
                          <h3>Ph.D. in Information Sciences</h3>
                          <span className="text-gray-500 font-mono text-xs">2023 - Present</span>
                        </div>
                        <p className="text-primary font-medium">Nara Institute of Science and Technology (NAIST), Nara, Japan</p>
                        <p className="text-gray-500 mt-1">
                          Focus: Human-Computer Interaction (HCI) and Digital Wellbeing. Developing context-aware blink monitoring architectures and non-intrusive feedback loops.
                        </p>
                      </div>

                      <div>
                        <div className="flex justify-between items-start font-sans font-semibold text-gray-900 mb-0.5">
                          <h3>Master's Degree</h3>
                          <span className="text-gray-500 font-mono text-xs">Completed</span>
                        </div>
                        <p className="text-primary font-medium">Hasanuddin University, Makassar, Indonesia</p>
                        <p className="text-gray-500 mt-1">
                          Advanced coursework and research foundations in computing and system analysis.
                        </p>
                      </div>

                      <div>
                        <div className="flex justify-between items-start font-sans font-semibold text-gray-900 mb-0.5">
                          <h3>Bachelor's Degree</h3>
                          <span className="text-gray-500 font-mono text-xs">Completed</span>
                        </div>
                        <p className="text-primary font-medium">Universitas Dipa Makassar, Makassar, Indonesia</p>
                        <p className="text-gray-500 mt-1">
                          Gained a solid foundation in core information technology, programming, and software engineering.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Publications */}
                  <div>
                    <h2 className="font-sans text-xs uppercase font-bold tracking-wider text-primary border-b border-gray-200 pb-1 mb-4">Selected Publications</h2>
                    <div className="space-y-3 font-sans">
                      <div className="p-3 bg-gray-50 rounded border border-gray-150">
                        <p className="font-semibold text-gray-900 text-xs">
                          Rasyid, MF; Matsui, T; Matsuda, Y; Suwa, H; Yasumoto, K. "Context-Aware Adaptive Feedback for Maintaining Healthy Blink Rates During Screen Use."
                        </p>
                        <p className="text-gray-500 mt-1">
                          Accepted in <span className="text-primary font-medium italic">International Conference on Mobile Computing and Ubiquitous Systems</span>, 2025.
                        </p>
                      </div>

                      <div className="p-3 bg-gray-50 rounded border border-gray-150">
                        <p className="font-semibold text-gray-900 text-xs">
                          Muhammad, FR; Tomokazu, M; Yuki, M; Hirohiko, S; Keiichi, Y. "EyeWise: A Nudge Theory-Based Approach to Enhancing Blink Behavior in Computer Users."
                        </p>
                        <p className="text-gray-500 mt-1">
                          Accepted in <span className="text-gray-700 italic font-medium">Multimedia Communication and Distributed Processing Workshop</span>, 2024.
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
                        <p className="text-gray-600">Human-Computer Interaction (HCI), Digital Wellbeing, Eye-Blink Dynamics, Cognitive Load Analysis, Computer Vision.</p>
                      </div>
                      <div>
                        <span className="font-bold text-gray-900 block mb-1">Technical Skills</span>
                        <p className="text-gray-600">Python, Machine Learning (PyTorch, OpenCV, Scikit-learn), IoT System Design, React/TypeScript for user interface testbeds.</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Print Only Footer */}
                <div className="hidden print:block mt-12 pt-4 border-t border-gray-300 text-center text-xs text-gray-400 font-mono">
                  Academic CV of M. Furqan Rasyid • github.com/Muh-Furqan
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
