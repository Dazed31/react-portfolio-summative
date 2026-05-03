import ProjectItem from "./ProjectItem";

function ProjectList({ projects, onDeleteProject }) {
  return (
    <div className="card">
      {projects.map((project) => (
        <ProjectItem
          key={project.id}
          project={project}
          onDeleteProject={onDeleteProject}
        />
      ))}
    </div>
  );
}

export default ProjectList;