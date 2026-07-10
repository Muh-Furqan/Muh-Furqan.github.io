import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send, Inbox, CheckCircle, Trash2 } from 'lucide-react';
import { Message } from '../types';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [affiliation, setAffiliation] = useState('');
  const [subject, setSubject] = useState('');
  const [content, setContent] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [isSuccess, setIsSuccess] = useState(false);
  const [activeTab, setActiveTab] = useState<'send' | 'inbox'>('send');

  useEffect(() => {
    const saved = localStorage.getItem('rasyid_portfolio_messages');
    if (saved) {
      try {
        setMessages(JSON.parse(saved));
      } catch (e) {
        console.error('Error parsing messages', e);
      }
    }
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name || !email || !content) return;

    const newMessage: Message = {
      id: Math.random().toString(36).substring(2, 9),
      name,
      email,
      affiliation: affiliation || 'Independent Researcher',
      subject: subject || 'Academic Collaboration Inquiry',
      content,
      timestamp: new Date().toLocaleString()
    };

    const updated = [newMessage, ...messages];
    setMessages(updated);
    localStorage.setItem('rasyid_portfolio_messages', JSON.stringify(updated));

    // Clear form
    setName('');
    setEmail('');
    setAffiliation('');
    setSubject('');
    setContent('');
    setIsSuccess(true);

    setTimeout(() => {
      setIsSuccess(false);
      setActiveTab('inbox');
    }, 1500);
  };

  const handleDelete = (id: string) => {
    const updated = messages.filter(m => m.id !== id);
    setMessages(updated);
    localStorage.setItem('rasyid_portfolio_messages', JSON.stringify(updated));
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

          {/* Modal */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="relative w-full max-w-2xl bg-white text-gray-900 rounded-lg shadow-2xl overflow-hidden flex flex-col border border-gray-200"
          >
            {/* Header / Tabs */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 bg-gray-50 shrink-0">
              <div className="flex gap-4">
                <button
                  onClick={() => setActiveTab('send')}
                  className={`pb-1 text-sm font-semibold border-b-2 transition-colors ${
                    activeTab === 'send'
                      ? 'border-primary text-primary'
                      : 'border-transparent text-gray-400 hover:text-gray-600'
                  }`}
                >
                  Send Message
                </button>
                <button
                  onClick={() => setActiveTab('inbox')}
                  className={`pb-1 text-sm font-semibold border-b-2 transition-colors flex items-center gap-1.5 ${
                    activeTab === 'inbox'
                      ? 'border-primary text-primary'
                      : 'border-transparent text-gray-400 hover:text-gray-600'
                  }`}
                >
                  <Inbox className="w-4 h-4" />
                  Sent Messages ({messages.length})
                </button>
              </div>

              <button
                onClick={onClose}
                className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-200 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content Container */}
            <div className="p-6 overflow-y-auto max-h-[70vh]">
              {isSuccess ? (
                <div className="py-12 flex flex-col items-center justify-center text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  >
                    <CheckCircle className="w-16 h-16 text-emerald-500 mb-4" />
                  </motion.div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2 font-sans">Message Dispatched</h3>
                  <p className="text-gray-500 max-w-sm">
                    Thank you! Your message has been saved to client local storage. You can view it in the "Sent Messages" tab.
                  </p>
                </div>
              ) : activeTab === 'send' ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={e => setName(e.target.value)}
                        placeholder="Dr. Evelyn Carter"
                        className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-primary text-sm bg-gray-50 focus:bg-white transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                        Your Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        placeholder="e.carter@university.edu"
                        className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-primary text-sm bg-gray-50 focus:bg-white transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                        Affiliation
                      </label>
                      <input
                        type="text"
                        value={affiliation}
                        onChange={e => setAffiliation(e.target.value)}
                        placeholder="University of Tokyo"
                        className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-primary text-sm bg-gray-50 focus:bg-white transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                        Subject
                      </label>
                      <input
                        type="text"
                        value={subject}
                        onChange={e => setSubject(e.target.value)}
                        placeholder="Potential Postdoc Inquiry"
                        className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-primary text-sm bg-gray-50 focus:bg-white transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                      Your Message *
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={content}
                      onChange={e => setContent(e.target.value)}
                      placeholder="Write your research inquiries or feedback here..."
                      className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-primary text-sm bg-gray-50 focus:bg-white transition-colors resize-none"
                    />
                  </div>

                  <div className="flex justify-end pt-2">
                    <button
                      type="submit"
                      className="bg-primary text-white hover:bg-primary/95 px-5 py-2.5 rounded font-sans text-sm font-semibold flex items-center gap-2 shadow-md transition-all active:scale-[0.98]"
                    >
                      <Send className="w-4 h-4" />
                      Send Inquiry
                    </button>
                  </div>
                </form>
              ) : (
                <div className="space-y-4">
                  {messages.length === 0 ? (
                    <div className="py-12 flex flex-col items-center justify-center text-center text-gray-400">
                      <Inbox className="w-12 h-12 mb-3 stroke-1" />
                      <p className="text-sm font-medium">No messages sent yet</p>
                      <p className="text-xs max-w-xs mt-1">
                        Use the "Send Message" tab to write a simulated academic or postdoc message to M. Furqan Rasyid!
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {messages.map(m => (
                        <div
                          key={m.id}
                          className="p-4 rounded-lg bg-gray-50 border border-gray-200 flex flex-col gap-2 relative group hover:border-primary/20 transition-all"
                        >
                          <div className="flex justify-between items-start">
                            <div>
                              <h4 className="font-semibold text-gray-900 font-sans text-sm">{m.subject}</h4>
                              <p className="text-xs text-gray-500 mt-0.5">
                                From: <span className="font-semibold">{m.name}</span> ({m.email})
                              </p>
                              <p className="text-xs text-primary font-medium">{m.affiliation}</p>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-[10px] font-mono text-gray-400">{m.timestamp}</span>
                              <button
                                onClick={() => handleDelete(m.id)}
                                className="p-1 text-gray-400 hover:text-red-500 rounded hover:bg-gray-200 transition-colors"
                                title="Delete Message"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                          <p className="text-xs text-gray-600 border-t border-gray-200 pt-2 whitespace-pre-wrap leading-relaxed">
                            {m.content}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
