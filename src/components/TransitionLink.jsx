import { Link, useNavigate } from 'react-router-dom';

export function TransitionLink({ to, className, children, imageSelector, ...props }) {
  const navigate = useNavigate();

  const follow = (event) => {
    if (
      event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
      !document.startViewTransition
    ) return;
    event.preventDefault();
    const image = imageSelector ? event.currentTarget.querySelector(imageSelector) : null;
    if (image) image.style.viewTransitionName = 'case-hero';
    const transition = document.startViewTransition(() => navigate(to));
    transition.finished.finally(() => {
      if (image) image.style.viewTransitionName = '';
    });
  };

  return <Link to={to} className={className} onClick={follow} {...props}>{children}</Link>;
}
