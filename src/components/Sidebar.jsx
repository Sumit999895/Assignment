export default function Sidebar({ onAddQuestion }) {
  const questionTypes = [
    { id: "categorize", label: "Categorize" },
    { id: "cloze", label: "Cloze" },
    { id: "comprehension", label: "Comprehension" },
  ];

  return (
    <div className="w-64 bg-gray-800 text-white p-4">
      <h2 className="text-xl font-bold mb-4">Add Question</h2>
      {questionTypes.map((q) => (
        <button
          key={q.id}
          onClick={() => onAddQuestion(q.id)}
          className="w-full text-left px-3 py-2 mb-2 bg-gray-700 rounded hover:bg-gray-600"
        >
          ➕ {q.label}
        </button>
      ))}
    </div>
  );
}
