import { useState } from "react";
import ProjectForm from "./components/ProjectForm";
import ProjectList from "./components/ProjectList";
import SearchBar from "./components/SearchBar";

function App() {
  const [projects, setProjects] = useState([
    { id: 1, title: "Project 1", description: "Description of the project" },
    { id: 2, title: "Project 2", description: "Description of the project" },
    { id: 3, title: "Project 3", description: "Description of the project" }
  ]);

  const [searchText, setSearchText] = useState("");

  function handleAddProject(newProject) {
    const projectWithId = {
      ...newProject,
      id: Date.now()
    };
    setProjects([...projects, projectWithId]);
  }

  function handleDeleteProject(projectId) {
    const updatedProjects = projects.filter((project) => project.id !== projectId);
    setProjects(updatedProjects);
  }

  const filteredProjects = projects.filter((project) =>
    project.title.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <div className="container">
      <h1>Personal Project Showcase App</h1>

      <ProjectForm onAddProject={handleAddProject} />

      <SearchBar
        searchText={searchText}
        onSearchChange={setSearchText}
      />

      <ProjectList
        projects={filteredProjects}
        onDeleteProject={handleDeleteProject}
      />
    </div>
  );
}

export default App;