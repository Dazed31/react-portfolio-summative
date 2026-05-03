function ProjectItem({ project, onDeleteProject }) {
  return (
    <div className="project">
      <button onClick={() => onDeleteProject(project.id)}>X</button>

      <div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
      </div>
    </div>
  );
}

export default ProjectItem;