import { useState } from "react";
import toast from "react-hot-toast";
import { FiHelpCircle, FiCheckCircle } from "react-icons/fi";

import { aiGenerateQuiz } from "../../services/api";
import Card from "../../components/Card";
import Button from "../../components/Button";
import Loader from "../../components/Loader";

const subjects = ["Mathematics", "Physics", "Chemistry", "Biology", "Computer Science", "English"];

export default function QuizGenerator() {
  const [form, setForm] = useState({ subject: "Mathematics", topic: "", num_questions: 5 });
  const [quiz, setQuiz] = useState(null);
  const [loading, setLoading] = useState(false);
  const [revealed, setRevealed] = useState({});

  const handleGenerate = async (ev) => {
    ev.preventDefault();
    if (!form.topic.trim()) return toast.error("Enter a topic to generate quiz questions");
    setLoading(true);
    setQuiz(null);
    setRevealed({});
    try {
      const res = await aiGenerateQuiz(form);
      setQuiz(res.data);
    } catch (err) {
      toast.error(err.response?.data?.detail || "Could not generate quiz");
    } finally {
      setLoading(false);
    }
  };

  const toggleReveal = (idx) => setRevealed((r) => ({ ...r, [idx]: !r[idx] }));

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="page-title flex items-center gap-2">
          <FiHelpCircle className="text-primary-600" /> AI Quiz Generator
        </h1>
        <p className="text-slate-500 text-sm mt-1">Generate MCQs on any topic to test your understanding.</p>
      </div>

      <Card>
        <form onSubmit={handleGenerate} className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-slate-600 mb-1 block">Subject</label>
              <select
                className="input-field"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
              >
                {subjects.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-slate-600 mb-1 block">Number of Questions</label>
              <input
                type="number"
                min={1}
                max={20}
                className="input-field"
                value={form.num_questions}
                onChange={(e) => setForm({ ...form, num_questions: Number(e.target.value) })}
              />
            </div>
          </div>
          <div>
            <label className="text-sm font-medium text-slate-600 mb-1 block">Topic</label>
            <input
              className="input-field"
              placeholder="e.g. Newton's Laws of Motion"
              value={form.topic}
              onChange={(e) => setForm({ ...form, topic: e.target.value })}
            />
          </div>
          <Button type="submit" className="w-full" loading={loading}>
            Generate Quiz
          </Button>
        </form>
      </Card>

      {loading && <Loader label="Generating quiz questions..." />}

      {quiz && (
        <div className="space-y-4">
          {quiz.questions.map((q, idx) => (
            <Card key={idx}>
              <p className="font-semibold text-slate-800 mb-3">
                {idx + 1}. {q.question}
              </p>
              <div className="space-y-2 mb-3">
                {q.options.map((opt) => (
                  <div
                    key={opt}
                    className={`px-4 py-2 rounded-xl border text-sm ${
                      revealed[idx] && opt === q.answer
                        ? "border-emerald-400 bg-emerald-50 text-emerald-700 font-semibold"
                        : "border-slate-200 text-slate-600"
                    }`}
                  >
                    {opt}
                  </div>
                ))}
              </div>
              <button
                onClick={() => toggleReveal(idx)}
                className="flex items-center gap-1 text-sm font-semibold text-primary-600 hover:underline"
              >
                <FiCheckCircle /> {revealed[idx] ? "Hide Answer" : "Show Answer"}
              </button>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
