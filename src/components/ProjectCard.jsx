import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { TransitionLink } from './TransitionLink';

export function ProjectCard({ project, order }) {
  const thumb = useRef();

  const tilt = (event) => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const rect = thumb.current.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    thumb.current.style.setProperty('--rx', `${-y * 7}deg`);
    thumb.current.style.setProperty('--ry', `${x * 8}deg`);
    thumb.current.classList.add('is-tilting');
  };

  const reset = () => {
    thumb.current?.classList.remove('is-tilting');
    thumb.current?.style.setProperty('--rx', '0deg');
    thumb.current?.style.setProperty('--ry', '0deg');
  };

  return (
    <TransitionLink
      className="project-card"
      to={`/work/${project.slug}`}
      imageSelector="img"
      data-reveal
      style={{ '--delay': `${order * 80}ms` }}
      onPointerMove={tilt}
      onPointerLeave={reset}
    >
      <div ref={thumb} className="project-thumb">
        <img src={project.cover} alt="" />
      </div>
      <div className="project-card-meta">
        <p>{project.category}</p>
        <span>{project.index}</span>
      </div>
      <h3>{project.title}</h3>
      <div className="tag-row">
        {project.tags.slice(0, 3).map((tag) => <span key={tag}>{tag}</span>)}
      </div>
      <span className="card-arrow" aria-hidden="true"><ArrowUpRight /></span>
    </TransitionLink>
  );
}
