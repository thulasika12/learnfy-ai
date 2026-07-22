import { useState } from "react";
import toast from "react-hot-toast";
import { FiLayers, FiRotateCw, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";

import { aiChat } from "../../services/api";
import Card from "../../components/Card";
import Button from "../../components/Button";
import Loader from "../../components/Loader";

/**
 * Flashcards are generated using the general /ai/chat endpoint with a prompt
 * asking for strict "Q: ... | A: ..." lines, which are then parsed on the
 * client. For guaranteed structured output, consider adding a dedicated
 * POST /ai/flashcards endpoint on the backend (mirroring generate-quiz).
 */
export default function Flashcards() {
  const [topic, setTopic] = useState("");
  const [count, setCount] = useState(6);
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState({});
  const [index, setIndex] = useState(0);
  const [loading, setLoading] = useState(false);

  const parseCards = (text) => {
    const lines = text.split("\n").filter((l) => l.includes("|") && l.toLowerCase().includes("q:"));
    return lines
      .map((line) => {
        const [qPart, aPart] = line.split("|");
        return {
          question: qPart.replace(/^\s*Q:\s*/i, "").trim(),
          answer: (aPart || "").replace(/^\s*A:\s*/i, "").trim(),
        };
      })
      .filter((c) => c.question && c.answer);
  };

  const handleGenerate = async (ev) => {
    ev.preventDefault();
    if (!topic.trim()) return toast.error("Enter a topic for your flashcards");
    setLoading(true);
    setCards([]);
    setFlipped({});
    setIndex(0);
    try {
      const prompt =
        `Create exactly ${count} flashcards for studying the topic "${topic}". ` +
        `Reply with ONLY ${count} lines, each in the exact format: Q: <question> | A: <answer>. ` +
        `No numbering, no extra commentary.`;
      const res = await aiChat({ question: prompt });
      const parsed = parseCards(res.data.answer);
      if (parsed.length === 0) {
        toast.error("Couldn't parse flashcards — try a more specific topic");
      } else {
        setCards(parsed);
      }
    } catch (err) {
      toast.error(err.response?.data?.detail || "Could not generate flashcards");
    } finally {
      setLoading(false);
    }
  };

  const current = cards[index];

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="page-title flex items-center gap-2">
          <FiLayers className="text-primary-600" /> AI Flashcards
        </h1>
        <p className="text-slate-500 text-sm mt-1">Generate quick-fire flashcards for any topic to test recall.</p>
      </div>

      <Card>
        <form onSubmit={handleGenerate} className="space-y-4">
          <div>
            <label className="text-sm font-medium text-slate-600 mb-1 block">Topic</label>
            <input
              className="input-field"
              placeholder="e.g. French Revolution key dates"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
            />
          </div>
          <div>
            <label className="text-sm font-medium text-slate-600 mb-1 block">Number of cards</label>
            <input
              type="number"
              min={3}
              max={20}
              className="input-field"
              value={count}
              onChange={(e) => setCount(Number(e.target.value))}
            />
          </div>
          <Button type="submit" className="w-full" loading={loading}>
            Generate Flashcards
          </Button>
        </form>
      </Card>

      {loading && <Loader label="Creating your flashcards..." />}

      {current && (
        <div className="space-y-4">
          <div className="relative h-56 [perspective:1000px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={index + (flipped[index] ? "-back" : "-front")}
                initial={{ rotateY: 90, opacity: 0 }}
                animate={{ rotateY: 0, opacity: 1 }}
                exit={{ rotateY: -90, opacity: 0 }}
                transition={{ duration: 0.25 }}
                onClick={() => setFlipped((f) => ({ ...f, [index]: !f[index] }))}
                className="absolute inset-0 glass-card bg-brand-gradient text-white flex items-center justify-center text-center p-8 cursor-pointer select-none"
              >
                <p className="text-lg font-semibold">
                  {flipped[index] ? current.answer : current.question}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-between">
            <button
              onClick={() => setIndex((i) => Math.max(0, i - 1))}
              disabled={index === 0}
              className="btn-secondary disabled:opacity-40"
            >
              <FiChevronLeft />
            </button>
            <button
              onClick={() => setFlipped((f) => ({ ...f, [index]: !f[index] }))}
              className="flex items-center gap-2 text-sm font-semibold text-primary-600"
            >
              <FiRotateCw /> Flip Card ({index + 1}/{cards.length})
            </button>
            <button
              onClick={() => setIndex((i) => Math.min(cards.length - 1, i + 1))}
              disabled={index === cards.length - 1}
              className="btn-secondary disabled:opacity-40"
            >
              <FiChevronRight />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
