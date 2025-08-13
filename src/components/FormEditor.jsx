import { useState } from "react";
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";

export default function App() {
  const [questions, setQuestions] = useState([
    { id: "1", text: "Question 1" },
    { id: "2", text: "Question 2" },
    { id: "3", text: "Question 3" },
  ]);

  const handleOnDragEnd = (result) => {
    if (!result.destination) return;
    const reordered = Array.from(questions);
    const [moved] = reordered.splice(result.source.index, 1);
    reordered.splice(result.destination.index, 0, moved);
    setQuestions(reordered);
  };

  return (
    <DragDropContext onDragEnd={handleOnDragEnd}>
      <Droppable droppableId="questions">
        {(provided) => (
          <div {...provided.droppableProps} ref={provided.innerRef}>
            {questions.map((q, idx) => (
              <Draggable key={q.id} draggableId={String(q.id)} index={idx}>
                {(provided) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                    style={{
                      padding: "10px",
                      margin: "5px",
                      background: "white",
                      border: "1px solid #ccc",
                      borderRadius: "8px",
                      ...provided.draggableProps.style,
                    }}
                  >
                    {q.text}
                  </div>
                )}
              </Draggable>
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </DragDropContext>
  );
}
