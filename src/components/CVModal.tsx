import { motion, AnimatePresence } from 'motion/react';
import { X, Mail, Globe, MapPin, Printer, Download, Award, FileText, GraduationCap } from 'lucide-react';
import { usePortfolioData } from '../context/PortfolioDataContext';

interface CVModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CVModal({ isOpen, onClose }: CVModalProps) {
  const { cvData, hero, publications, timeline } = usePortfolioData();

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadText = () => {
    const pubList = publications.map((p, idx) => `${idx + 1}. ${p.authors}. "${p.title}." ${p.venue}, ${p.year}.`).join('\n');
    const eduList = timeline.map(e => `${e.title} (${e.year})\n${e.institution}\n- ${e.description}`).join('\n\n');

    const cvText = `
=========================================
M. FURQAN RASYID - ACADEMIC CV
=========================================
Email: ${cvData?.email || 'muhammadfurqan218@gmail.com'}
GitHub: ${cvData?.github || 'github.com/Muh-Furqan'}
Location: ${cvData?.location || 'NAIST, Nara, Japan'}
Role: ${cvData?.role || 'HCI & Intelligent UI Researcher'}

-----------------------------------------
PROFESSIONAL SUMMARY
-----------------------------------------
${cvData?.summary || 'Researcher specializing in Human-Computer Interaction (HCI) and intelligent user interfaces.'}

-----------------------------------------
EDUCATION & TIMELINE
-----------------------------------------
${eduList}

-----------------------------------------
PUBLICATIONS
-----------------------------------------
${pubList}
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
                  className="p-2 text-gray-600 hover:text-primary hover:bg-gray-100 rounded-md transition-colors flex items-center gap-1.5 text-sm font-medium cursor-pointer"
                  title="Print CV"
                >
                  <Printer className="w-4 h-4" />
                  <span className="hidden sm:inline">Print / Save PDF</span>
                </button>
                <button
                  onClick={handleDownloadText}
                  className="p-2 text-gray-600 hover:text-primary hover:bg-gray-100 rounded-md transition-colors flex items-center gap-1.5 text-sm font-medium cursor-pointer"
                  title="Download as Text"
                >
                  <Download className="w-4 h-4" />
                  <span className="hidden sm:inline">Download CV</span>
                </button>
                <div className="w-[1px] h-6 bg-gray-300 mx-1 hidden sm:block" />
                <button
                  onClick={onClose}
                  className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-200 rounded-full transition-colors cursor-pointer"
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
                  <h1 className="font-display text-4xl font-bold text-primary tracking-tight mb-2">{hero?.name || 'Muhammad Furqan Rasyid'}</h1>
                  <p className="font-sans text-lg text-gray-600 font-medium mb-4">{hero?.title || 'Doctor of Engineering | HCI Researcher'}</p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-gray-500 font-mono">
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-gray-400 shrink-0" />
                      <span>{cvData?.email || 'muhammadfurqan218@gmail.com'}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Globe className="w-4 h-4 text-gray-400 shrink-0" />
                      <span>{cvData?.github || 'github.com/Muh-Furqan'}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-gray-400 shrink-0" />
                      <span>{cvData?.location || 'NAIST, Nara, Japan'}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Award className="w-4 h-4 text-gray-400 shrink-0" />
                      <span>{cvData?.role || 'HCI & Intelligent UI Researcher'}</span>
                    </div>
                  </div>
                </div>

                {/* CV Main Grid */}
                <div className="space-y-8 text-sm leading-relaxed text-gray-700">
                  {/* Summary */}
                  <div>
                    <h2 className="font-sans text-xs uppercase font-bold tracking-wider text-primary border-b border-gray-200 pb-1 mb-3">Professional Summary</h2>
                    <p className="text-gray-600 leading-relaxed">
                      {cvData?.summary || 'Researcher specializing in Human-Computer Interaction (HCI) and intelligent user interfaces. Passionate about designing context-aware adaptive systems that support digital wellbeing, physical eye health, and optimized human-technology interaction.'}
                    </p>
                  </div>

                  {/* Education & Academic Experience */}
                  <div>
                    <h2 className="font-sans text-xs uppercase font-bold tracking-wider text-primary border-b border-gray-200 pb-1 mb-4 flex items-center gap-1.5">
                      <GraduationCap className="w-4 h-4" /> Education &amp; Academic Timeline
                    </h2>
                    <div className="space-y-4">
                      {timeline.map(item => (
                        <div key={item.id}>
                          <div className="flex justify-between items-start font-sans font-semibold text-gray-900 mb-0.5">
                            <h3>{item.title}</h3>
                            <span className="text-gray-500 font-mono text-xs">{item.year}</span>
                          </div>
                          <p className="text-primary font-medium">{item.institution}</p>
                          <p className="text-gray-500 mt-1">{item.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Honors, Awards & Grants */}
                  <div>
                    <h2 className="font-sans text-xs uppercase font-bold tracking-wider text-primary border-b border-gray-200 pb-1 mb-4 flex items-center gap-1.5">
                      <Award className="w-4 h-4" /> Honors, Grants &amp; Certifications
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="p-3 bg-gray-50 rounded border border-gray-150">
                        <p className="font-semibold text-gray-900 text-xs">NAIST Doctoral Scholarship</p>
                        <p className="text-gray-500 text-[11px] mt-0.5">Full tuition exemption and doctoral research stipend (2023–2026).</p>
                      </div>
                      <div className="p-3 bg-gray-50 rounded border border-gray-150">
                        <p className="font-semibold text-gray-900 text-xs">Dipanegara Foundation Grant (PI)</p>
                        <p className="text-gray-500 text-[11px] mt-0.5">Principal Investigator: YOLO visual detection for public health (2021–2022).</p>
                      </div>
                      <div className="p-3 bg-gray-50 rounded border border-gray-150">
                        <p className="font-semibold text-gray-900 text-xs">PEKERTI Teaching Certification</p>
                        <p className="text-gray-500 text-[11px] mt-0.5">Higher Education Teaching Methodology, Kemendikbudristek (2022).</p>
                      </div>
                      <div className="p-3 bg-gray-50 rounded border border-gray-150">
                        <p className="font-semibold text-gray-900 text-xs">Peer Review Service</p>
                        <p className="text-gray-500 text-[11px] mt-0.5">Reviewer for Int. J. of Human-Computer Interaction (Q1) &amp; PeerJ CS (Q2).</p>
                      </div>
                    </div>
                  </div>

                  {/* Selected Publications */}
                  <div>
                    <h2 className="font-sans text-xs uppercase font-bold tracking-wider text-primary border-b border-gray-200 pb-1 mb-4">Publications ({publications.length})</h2>
                    <div className="space-y-3 font-sans">
                      {publications.map(pub => (
                        <div key={pub.id} className="p-3 bg-gray-50 rounded border border-gray-150">
                          <p className="font-semibold text-gray-900 text-xs">
                            {pub.authors}. "{pub.title}."
                          </p>
                          <p className="text-gray-500 mt-1">
                            Published in <span className="text-primary font-medium italic">{pub.venue}</span>, {pub.year}.
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

                {/* Print Only Footer */}
                <div className="hidden print:block mt-12 pt-4 border-t border-gray-300 text-center text-xs text-gray-400 font-mono">
                  Academic CV of M. Furqan Rasyid • {cvData?.github || 'github.com/Muh-Furqan'}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
