import { useState } from "react";
import toast from "react-hot-toast";
import { FiFileText, FiUploadCloud } from "react-icons/fi";

import { aiSummarize } from "../../services/api";
import Card from "../../components/Card";
import Button from "../../components/Button";
import Loader from "../../components/Loader";

const lengths = [
  { value: "short", label: "Short" },
  { value: "medium", label: "Medium" },
  { value: "long", label: "Detailed" },
];

export default function PDFSummary() {
  const [text, setText] = useState("");
  const [length, setLength] = useState("medium");
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);
  const [fileName, setFileName] = useState("");

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileName(file.name);

    if (file.type === "text/plain") {
      const content = await file.text();
      setText(content);
    } else {
      toast("PDF text extraction happens differently per environment — for now, paste the note's text below.", {
        icon: "📄",
      });
    }
  };

  const handleSummarize = async () => {
    if (text.trim().length < 10) return toast.error("Please paste or upload some note text first");
    setLoading(true);
    setSummary("");
    try {
      const res = await aiSummarize({ text, length });
      setSummary(res.data.summary);
    } catch (err) {
      toast.error(err.response?.data?.detail || "Could not generate summary");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="page-title flex items-center gap-2">
          <FiFileText className="text-primary-600" /> AI Note Summarizer
        </h1>
        <p className="text-slate-500 text-sm mt-1">Paste your notes or upload a text file to get an instant summary.</p>
      </div>

      <Card>
        <label className="flex flex-col items-center justify-center gap-2 border-2 border-dashed border-slate-200 rounded-xl p-6 cursor-pointer hover:border-primary-400 hover:bg-primary-50/40 transition-colors mb-4">
          <FiUploadCloud size={24} className="text-slate-400" />
          <span className="text-sm text-slate-500">{fileName || "Upload a .txt file (or paste text below)"}</span>
          <input type="file" accept=".txt,.pdf,.doc,.docx" className="hidden" onChange={handleFileChange} />
        </label>

        <textarea
          className="input-field min-h-[180px]"
          placeholder="Paste your notes here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <div className="flex items-center gap-2 mt-4 mb-4">
          {lengths.map((l) => (
            <button
              key={l.value}
              onClick={() => setLength(l.value)}
              className={`px-4 py-1.5 rounded-xl text-sm font-semibold border transition-colors ${
                length === l.value
                  ? "bg-brand-gradient text-white border-transparent"
                  : "border-slate-200 text-slate-600 hover:bg-slate-50"
              }`}
            >
              {l.label}
            </button>
          ))}
        </div>

        <Button onClick={handleSummarize} loading={loading} className="w-full">
          Generate Summary
        </Button>
      </Card>

      {loading && <Loader label="Summarizing your notes..." />}

      {summary && (
        <Card>
          <h3 className="font-bold text-slate-800 mb-3">Summary</h3>
          <p className="text-sm text-slate-600 whitespace-pre-wrap leading-relaxed">{summary}</p>
        </Card>
      )}
    </div>
  );
}
