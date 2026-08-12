import Reveal from '../components/Reveal.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import { projects } from '../data/profile.js';

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="section-shell py-24 sm:py-28">
      <SectionHeading
        eyebrow="// projects"
        title="Featured Projects"
        description="Shipped, working software — each built end to end with a real backend, a real database, and a reason it exists."
      />

      <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {featured.map((project, i) => (
          <Reveal key={project.id} delay={i * 0.1}>
            <ProjectCard project={project} featured />
          </Reveal>
        ))}
      </div>

      {rest.length > 0 && (
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {rest.map((project, i) => (
            <Reveal key={project.id} delay={i * 0.1}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      )}
    </section>
  );
}
