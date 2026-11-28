import './Project_task.css'

function Project_task() {
  const projects = [
    {
      title: "MyPortfolio",
      description: "A personal portfolio website to showcase my profile, skills, and projects.",
      tech: "React.js, HTML, CSS"
    },
    {
      title: "Student Management System",
      description: "An application to add, view, and manage student details and records.",
      tech: "JavaScript, HTML, CSS"
    },
    {
      title: "Quiz App",
      description: "An interactive quiz app with multiple-choice questions and score tracking.",
      tech: "React.js, JavaScript, CSS"
    }
  ]

  return (
    <div className="project-page">
      <h1 className="project-heading">My Projects</h1>
      <div className="project-list">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <h2>{project.title}</h2>
            <p>{project.description}</p>
            <p className="project-tech">Tech: {project.tech}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Project_task
