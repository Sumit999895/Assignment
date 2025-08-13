import { useState } from "react";
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";

const newId = () => crypto.randomUUID?.() || String(Date.now() + Math.random());

export default function Editor() {
  const [questions, setQuestions] = useState([]);

  const addQuestion = (type) => {
    const base = { id: newId(), type, title: "", image: null };
    if (type === "cloze") {
      setQuestions((q) => [...q, { ...base, text: "" }]);
    } else if (type === "categorize") {
      setQuestions((q) => [
        ...q,
        { ...base, categories: ["Category A", "Category B"], items: ["Item 1", "Item 2"] },
      ]);
    } else if (type === "comprehension") {
      setQuestions((q) => [
        ...q,
        {
          ...base,
          passage: "",
          mcqs: [{ q: "Question 1", options: ["A", "B", "C", "D"], ans: 0 }],
        },
      ]);
    }
  };

  const removeQuestion = (id) => {
    setQuestions((q) => q.filter((x) => x.id !== id));
  };

  const updateQuestion = (id, patch) => {
    setQuestions((qs) => qs.map((q) => (q.id === id ? { ...q, ...patch } : q)));
  };

  const handleDragEnd = (result) => {
    if (!result.destination) return;
    const items = Array.from(questions);
    const [moved] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, moved);
    setQuestions(items);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-3xl font-bold mb-4">Form Editor</h2>

        {/* Add buttons at the top */}
        <div className="flex flex-wrap gap-3 mb-6">
          <button onClick={() => addQuestion("categorize")} className="px-4 py-2 rounded bg-emerald-600 text-white hover:bg-emerald-700">
            + Categorize
          </button>
          <button onClick={() => addQuestion("cloze")} className="px-4 py-2 rounded bg-amber-500 text-white hover:bg-amber-600">
            + Cloze
          </button>
          <button onClick={() => addQuestion("comprehension")} className="px-4 py-2 rounded bg-indigo-600 text-white hover:bg-indigo-700">
            + Comprehension
          </button>
        </div>

        {/* Draggable Questions */}
        <DragDropContext onDragEnd={handleDragEnd}>
          <Droppable droppableId="questions">
            {(provided) => (
              <div {...provided.droppableProps} ref={provided.innerRef} className="space-y-4">
                {questions.map((q, idx) => (
                  <Draggable key={q.id} draggableId={q.id} index={idx}>
                    {(provided) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        {...provided.dragHandleProps}
                        className="bg-white rounded-xl shadow p-4"
                      >
                        <div className="flex items-center justify-between">
                          <h3 className="font-semibold text-lg capitalize">
                            {idx + 1}. {q.type}
                          </h3>
                          <button
                            onClick={() => removeQuestion(q.id)}
                            className="text-red-600 hover:text-red-700 text-sm"
                            title="Remove question"
                          >
                            Remove ✖
                          </button>
                        </div>

                        {/* Common title */}
                        <input
                          className="mt-3 w-full border rounded px-3 py-2"
                          placeholder="Question title / instruction"
                          value={q.title}
                          onChange={(e) => updateQuestion(q.id, { title: e.target.value })}
                        />

                        {/* Type-specific editors */}
                        {q.type === "cloze" && (
                          <div className="mt-3">
                            <label className="block text-sm text-gray-600 mb-1">Cloze text (use ___ for blanks)</label>
                            <textarea
                              className="w-full border rounded px-3 py-2"
                              rows={3}
                              placeholder="e.g., The capital of India is ___ ."
                              value={q.text}
                              onChange={(e) => updateQuestion(q.id, { text: e.target.value })}
                            />
                          </div>
                        )}

                        {q.type === "categorize" && (
                          <div className="mt-3 grid md:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-sm text-gray-600 mb-1">Categories (comma separated)</label>
                              <input
                                className="w-full border rounded px-3 py-2"
                                value={q.categories.join(", ")}
                                onChange={(e) =>
                                  updateQuestion(q.id, {
                                    categories: e.target.value.split(",").map((s) => s.trim()).filter(Boolean),
                                  })
                                }
                                placeholder="Category A, Category B"
                              />
                            </div>
                            <div>
                              <label className="block text-sm text-gray-600 mb-1">Items (comma separated)</label>
                              <input
                                className="w-full border rounded px-3 py-2"
                                value={q.items.join(", ")}
                                onChange={(e) =>
                                  updateQuestion(q.id, {
                                    items: e.target.value.split(",").map((s) => s.trim()).filter(Boolean),
                                  })
                                }
                                placeholder="Item 1, Item 2, Item 3"
                              />
                            </div>
                          </div>
                        )}

                        {q.type === "comprehension" && (
                          <div className="mt-3 space-y-3">
                            <div>
                              <label className="block text-sm text-gray-600 mb-1">Passage</label>
                              <textarea
                                className="w-full border rounded px-3 py-2"
                                rows={4}
                                value={q.passage}
                                onChange={(e) => updateQuestion(q.id, { passage: e.target.value })}
                                placeholder="Paste passage text here..."
                              />
                            </div>

                            {/* Single MCQ for now */}
                            <div className="border rounded p-3">
                              <input
                                className="w-full border rounded px-3 py-2 mb-2"
                                value={q.mcqs[0].q}
                                onChange={(e) =>
                                  updateQuestion(q.id, {
                                    mcqs: [{ ...q.mcqs[0], q: e.target.value }],
                                  })
                                }
                                placeholder="MCQ question"
                              />
                              <div className="grid md:grid-cols-2 gap-2">
                                {q.mcqs[0].options.map((opt, i) => (
                                  <input
                                    key={i}
                                    className="border rounded px-3 py-2"
                                    value={opt}
                                    onChange={(e) => {
                                      const opts = [...q.mcqs[0].options];
                                      opts[i] = e.target.value;
                                      updateQuestion(q.id, { mcqs: [{ ...q.mcqs[0], options: opts }] });
                                    }}
                                    placeholder={`Option ${i + 1}`}
                                  />
                                ))}
                              </div>
                              <div className="mt-2">
                                <label className="text-sm mr-2">Correct option index:</label>
                                <input
                                  type="number"
                                  min={0}
                                  max={q.mcqs[0].options.length - 1}
                                  className="w-20 border rounded px-2 py-1"
                                  value={q.mcqs[0].ans}
                                  onChange={(e) =>
                                    updateQuestion(q.id, { mcqs: [{ ...q.mcqs[0], ans: Number(e.target.value) }] })
                                  }
                                />
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </Draggable>
                ))}
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        </DragDropContext>

        {/* Save button */}
        {questions.length > 0 && (
          <div className="mt-6">
            <button className="px-5 py-2 rounded bg-blue-600 text-white hover:bg-blue-700">
              Save Form (wire to backend later)
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
