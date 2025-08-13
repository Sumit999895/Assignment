export default function QuestionEditor({ question, onChange }) {
  if (!question) {
    return (
      <div className="flex items-center justify-center h-full text-gray-500">
        Select or add a question to start editing
      </div>
    );
  }

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4 capitalize">{question.type} Question</h2>
      <textarea
        value={question.text}
        onChange={(e) => onChange({ ...question, text: e.target.value })}
        placeholder="Enter your question here..."
        className="w-full border p-2 rounded"
        rows={4}
      />
    </div>
  );
}
