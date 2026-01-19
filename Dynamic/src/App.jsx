import { useState } from "react";

const QUESTION_TYPES = ["text", "number", "email"];

export function DynamicFormBuilder() {
  const [questions, setQuestions] = useState([]);

  const addQuestion = () => {
    setQuestions(prev => [
      ...prev,
      {
        id: Date.now(),
        text: "",
        type: "text"
      }
    ]);
  };

  const removeQuestion = (id) => {
    setQuestions(prev => prev.filter(q => q.id !== id));
  };

  const updateQuestion = (id, field, value) => {
    setQuestions(prev =>
      prev.map(q =>
        q.id === id ? { ...q, [field]: value } : q
      )
    );
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Dynamic Survey Builder</h2>

      <button onClick={addQuestion}>Add Question</button>

      {questions.map((q, index) => (
        <div key={q.id} style={{ marginTop: 10 }}>
          <input
            type="text"
            placeholder={`Question ${index + 1}`}
            value={q.text}
            onChange={(e) =>
              updateQuestion(q.id, "text", e.target.value)
            }
          />

          <select
            value={q.type}
            onChange={(e) =>
              updateQuestion(q.id, "type", e.target.value)
            }
          >
            {QUESTION_TYPES.map(type => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>

          <button onClick={() => removeQuestion(q.id)}>❌</button>
        </div>
      ))}

      <hr />

      <h3>Live Preview</h3>
      {questions.map((q, i) => (
        <div key={q.id}>
          {i + 1}. {q.text || "Untitled"} ({q.type})
        </div>
      ))}
    </div>
  );
}
