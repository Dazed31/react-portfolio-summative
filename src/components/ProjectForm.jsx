import { useState } from "react";

function ProjectForm({ onAddProject }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (title.trim() === "" || description.trim() === "") {
      return;
    }

    onAddProject({ title, description });

    setTitle("");
    setDescription("");
  }

  return (
    <form onSubmit={handleSubmit} className="card">
      <h2>Add Project</h2>

      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      />

      <textarea
        placeholder="Description"
        value={description}
        onChange={(event) => setDescription(event.target.value)}
      />

      <button type="submit">Add</button>
    </form>
  );
}

export default ProjectForm;