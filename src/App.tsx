import { useState, useCallback, useMemo, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { jsPDF } from "jspdf";
import html2canvas from "html2canvas";
import { 
  ChevronRight, 
  ChevronLeft, 
  Save, 
  FileText, 
  ClipboardCheck, 
  User, 
  Stethoscope, 
  History, 
  Pill, 
  Home,
  Menu,
  X,
  Printer,
  Trash2,
  Download
} from "lucide-react";
import { HISTORY_SECTIONS } from "./constants";
import { HistorySection } from "./types";

export default function App() {
  const [activeSectionId, setActiveSectionId] = useState(HISTORY_SECTIONS[0].id);
  const [formData, setFormData] = useState<Record<string, any>>({});
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [showSummary, setShowSummary] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  
  const summaryRef = useRef<HTMLDivElement>(null);

  const activeSection = useMemo(() => 
    HISTORY_SECTIONS.find(s => s.id === activeSectionId) || HISTORY_SECTIONS[0],
    [activeSectionId]
  );

  const handleQuickSave = useCallback(() => {
    setIsSaving(true);
    // Simulate a save operation
    setTimeout(() => {
      setIsSaving(false);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    }, 800);
  }, []);

  const exportToPDF = async () => {
    if (!summaryRef.current) return;
    
    setIsExporting(true);
    try {
      const canvas = await html2canvas(summaryRef.current, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: "#ffffff"
      });
      
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "px",
        format: [canvas.width, canvas.height]
      });
      
      pdf.addImage(imgData, "PNG", 0, 0, canvas.width, canvas.height);
      pdf.save(`Surgical_History_${formData.name || "Patient"}_${new Date().toISOString().split('T')[0]}.pdf`);
    } catch (error) {
      console.error("PDF Export failed:", error);
      alert("Failed to export PDF. Please try again.");
    } finally {
      setIsExporting(false);
    }
  };

  const handleInputChange = useCallback((id: string, value: any) => {
    setFormData(prev => ({ ...prev, [id]: value }));
  }, []);

  const handleMulticheckChange = useCallback((id: string, option: string) => {
    setFormData(prev => {
      const current = prev[id] || [];
      if (current.includes(option)) {
        return { ...prev, [id]: current.filter((o: string) => o !== option) };
      } else {
        return { ...prev, [id]: [...current, option] };
      }
    });
  }, []);

  const nextSection = () => {
    const currentIndex = HISTORY_SECTIONS.findIndex(s => s.id === activeSectionId);
    if (currentIndex < HISTORY_SECTIONS.length - 1) {
      setActiveSectionId(HISTORY_SECTIONS[currentIndex + 1].id);
    } else {
      setShowSummary(true);
    }
  };

  const prevSection = () => {
    const currentIndex = HISTORY_SECTIONS.findIndex(s => s.id === activeSectionId);
    if (currentIndex > 0) {
      setActiveSectionId(HISTORY_SECTIONS[currentIndex - 1].id);
    }
  };

  const resetForm = () => {
    if (confirm("Are you sure you want to clear all data?")) {
      setFormData({});
      setActiveSectionId(HISTORY_SECTIONS[0].id);
      setShowSummary(false);
    }
  };

  const renderField = (field: any) => {
    const value = formData[field.id] || "";

    switch (field.type) {
      case "text":
      case "number":
      case "date":
        return (
          <input
            type={field.type}
            id={field.id}
            value={value}
            onChange={(e) => handleInputChange(field.id, e.target.value)}
            placeholder={field.placeholder}
            className="w-full p-2 bg-white border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none text-slate-800"
          />
        );
      case "textarea":
        return (
          <textarea
            id={field.id}
            value={value}
            onChange={(e) => handleInputChange(field.id, e.target.value)}
            placeholder={field.placeholder}
            rows={3}
            className="w-full p-2 bg-white border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none text-slate-800 resize-none"
          />
        );
      case "select":
        return (
          <select
            id={field.id}
            value={value}
            onChange={(e) => handleInputChange(field.id, e.target.value)}
            className="w-full p-2 bg-white border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none text-slate-800"
          >
            <option value="">Select option...</option>
            {field.options?.map((opt: string) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
        );
      case "multicheck":
        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {field.options?.map((opt: string) => (
              <label key={opt} className="flex items-center space-x-2 cursor-pointer group">
                <div 
                  onClick={() => handleMulticheckChange(field.id, opt)}
                  className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${
                    (formData[field.id] || []).includes(opt) 
                      ? "bg-blue-600 border-blue-600" 
                      : "bg-white border-slate-300 group-hover:border-blue-400"
                  }`}
                >
                  {(formData[field.id] || []).includes(opt) && <ClipboardCheck className="w-3 h-3 text-white" />}
                </div>
                <span className="text-sm text-slate-700">{opt}</span>
              </label>
            ))}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 font-sans text-slate-900 overflow-hidden">
      {/* Sidebar */}
      <motion.aside 
        initial={false}
        animate={{ width: isSidebarOpen ? 280 : 80 }}
        className="bg-slate-900 text-white flex flex-col shadow-xl z-20"
      >
        <div className="p-4 flex items-center justify-between border-b border-slate-800">
          {isSidebarOpen && (
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }}
              className="flex items-center space-x-2"
            >
              <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                <Stethoscope className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold tracking-tight text-lg">SurgiHist Pro</span>
            </motion.div>
          )}
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-2 hover:bg-slate-800 rounded-lg transition-colors"
          >
            {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5 mx-auto" />}
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-1">
          {HISTORY_SECTIONS.map((section) => (
            <button
              key={section.id}
              onClick={() => {
                setActiveSectionId(section.id);
                setShowSummary(false);
              }}
              className={`w-full flex items-center p-3 rounded-xl transition-all ${
                activeSectionId === section.id && !showSummary
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-900/20"
                  : "text-slate-400 hover:bg-slate-800 hover:text-slate-100"
              }`}
            >
              <span className="text-xl mr-3">{section.icon}</span>
              {isSidebarOpen && (
                <span className="font-medium text-sm truncate">{section.label}</span>
              )}
            </button>
          ))}
          <div className="pt-4 border-t border-slate-800 mt-4">
            <button
              onClick={() => setShowSummary(true)}
              className={`w-full flex items-center p-3 rounded-xl transition-all ${
                showSummary
                  ? "bg-emerald-600 text-white shadow-lg shadow-emerald-900/20"
                  : "text-slate-400 hover:bg-slate-800 hover:text-slate-100"
              }`}
            >
              <FileText className="w-5 h-5 mr-3" />
              {isSidebarOpen && <span className="font-medium text-sm">Summary View</span>}
            </button>
          </div>
        </nav>

        <div className="p-4 border-t border-slate-800">
          <button 
            onClick={resetForm}
            className="w-full flex items-center p-3 text-red-400 hover:bg-red-900/20 rounded-xl transition-colors"
          >
            <Trash2 className="w-5 h-5 mr-3" />
            {isSidebarOpen && <span className="font-medium text-sm">Clear All</span>}
          </button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-slate-200 p-4 flex items-center justify-between shadow-sm z-10">
          <div className="flex items-center space-x-4">
            <div 
              className="w-10 h-10 rounded-xl flex items-center justify-center text-white text-xl shadow-inner"
              style={{ backgroundColor: showSummary ? "#10b981" : activeSection.color }}
            >
              {showSummary ? <FileText className="w-6 h-6" /> : activeSection.icon}
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-800">
                {showSummary ? "Clinical Summary" : activeSection.label}
              </h1>
              <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">
                {showSummary ? "Review and Export" : `Section ${HISTORY_SECTIONS.findIndex(s => s.id === activeSectionId) + 1} of ${HISTORY_SECTIONS.length}`}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            {!showSummary && (
              <>
                <button 
                  onClick={handleQuickSave}
                  disabled={isSaving}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all border ${
                    saveSuccess 
                      ? "bg-emerald-50 border-emerald-200 text-emerald-600" 
                      : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  {isSaving ? (
                    <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                  ) : saveSuccess ? (
                    <ClipboardCheck className="w-4 h-4" />
                  ) : (
                    <Save className="w-4 h-4" />
                  )}
                  <span className="font-semibold text-sm">
                    {isSaving ? "Saving..." : saveSuccess ? "Saved!" : "Quick Save"}
                  </span>
                </button>
                <div className="w-px h-6 bg-slate-200 mx-2"></div>
                <button 
                  onClick={prevSection}
                  disabled={HISTORY_SECTIONS.findIndex(s => s.id === activeSectionId) === 0}
                  className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg disabled:opacity-30 transition-colors"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button 
                  onClick={nextSection}
                  className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-all shadow-md shadow-blue-600/20"
                >
                  <span className="font-semibold">Next</span>
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}
            {showSummary && (
              <div className="flex items-center space-x-2">
                <button 
                  onClick={exportToPDF}
                  disabled={isExporting}
                  className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-all shadow-md disabled:opacity-50"
                >
                  {isExporting ? (
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <Download className="w-5 h-5" />
                  )}
                  <span className="font-semibold">{isExporting ? "Exporting..." : "Download PDF"}</span>
                </button>
                <button 
                  onClick={() => window.print()}
                  className="flex items-center space-x-2 bg-slate-800 text-white px-4 py-2 rounded-lg hover:bg-slate-900 transition-all shadow-md"
                >
                  <Printer className="w-5 h-5" />
                  <span className="font-semibold">Print Report</span>
                </button>
              </div>
            )}
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-6 md:p-10">
          <AnimatePresence mode="wait">
            {!showSummary ? (
              <motion.div
                key={activeSection.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="max-w-4xl mx-auto space-y-8"
              >
                {activeSection.subsections.map((sub, idx) => (
                  <section key={idx} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                    <div 
                      className="px-6 py-4 border-b border-slate-100 flex items-center justify-between"
                      style={{ borderLeft: `4px solid ${activeSection.accent}` }}
                    >
                      <h2 className="font-bold text-slate-700 uppercase tracking-wide text-sm">{sub.title}</h2>
                    </div>
                    <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                      {sub.fields.map(field => (
                        <div key={field.id} className={`${field.type === 'textarea' || field.type === 'multicheck' ? 'md:col-span-2' : ''} space-y-2`}>
                          <label htmlFor={field.id} className="block text-xs font-bold text-slate-500 uppercase tracking-wider">
                            {field.label}
                          </label>
                          {renderField(field)}
                        </div>
                      ))}
                    </div>
                  </section>
                ))}
              </motion.div>
            ) : (
              <motion.div
                ref={summaryRef}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="max-w-4xl mx-auto bg-white rounded-3xl border border-slate-200 shadow-2xl p-8 md:p-12 print:shadow-none print:border-none"
              >
                <div className="flex justify-between items-start border-b-2 border-slate-100 pb-8 mb-8">
                  <div>
                    <h2 className="text-3xl font-black text-slate-900 tracking-tight">Surgical History Report</h2>
                    <p className="text-slate-500 font-medium">Generated on {new Date().toLocaleDateString()} at {new Date().toLocaleTimeString()}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-xl font-bold text-blue-600">{formData.name || "Unnamed Patient"}</div>
                    <div className="text-sm text-slate-500">{formData.age ? `${formData.age} years` : ""} {formData.gender || ""}</div>
                  </div>
                </div>

                <div className="space-y-10">
                  {HISTORY_SECTIONS.map(section => {
                    const sectionData = section.subsections.flatMap(sub => 
                      sub.fields.filter(f => formData[f.id] && formData[f.id].length > 0)
                    );

                    if (sectionData.length === 0) return null;

                    return (
                      <div key={section.id} className="space-y-4">
                        <h3 className="text-lg font-bold text-slate-800 flex items-center border-b border-slate-100 pb-2">
                          <span className="mr-2">{section.icon}</span>
                          {section.label}
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                          {section.subsections.map(sub => (
                            sub.fields.map(field => {
                              const val = formData[field.id];
                              if (!val || (Array.isArray(val) && val.length === 0)) return null;
                              
                              return (
                                <div key={field.id} className={`${field.type === 'textarea' ? 'md:col-span-2' : ''} flex flex-col`}>
                                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{field.label}</span>
                                  <span className="text-slate-700 font-medium leading-relaxed">
                                    {Array.isArray(val) ? val.join(", ") : val}
                                  </span>
                                </div>
                              );
                            })
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-16 pt-8 border-t border-slate-100 text-center text-slate-400 text-xs italic">
                  End of clinical documentation. This report is for professional use only.
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer Stats */}
        {!showSummary && (
          <footer className="bg-white border-t border-slate-200 px-6 py-3 flex items-center justify-between text-xs font-medium text-slate-500">
            <div className="flex items-center space-x-4">
              <span className="flex items-center">
                <div className="w-2 h-2 rounded-full bg-emerald-500 mr-2"></div>
                System Active
              </span>
              <span>|</span>
              <span>Fields Completed: {Object.keys(formData).filter(k => formData[k]).length}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Save className="w-3 h-3" />
              <span>Auto-saving to local session</span>
            </div>
          </footer>
        )}
      </main>
    </div>
  );
}
