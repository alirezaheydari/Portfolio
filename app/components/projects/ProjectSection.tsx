import Header from '../general/Header'
import ProjectCard from './ProjectCard'

export default function ProjectSection() {
  return (
    <section id="projects" className="my-12">
          <Header title="Recent Projects" />
          <div className="w-[80%] mx-auto grid grid-cols-1 sm:grid-cols-2 gap-10 overflow-hidden ">
              <ProjectCard imagePath="/images/project1.jpg" title="Project 1" description="Description for Project 1" />
          </div>
    </section>
  )
}
