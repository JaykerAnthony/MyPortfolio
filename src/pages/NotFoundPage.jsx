import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <main id="main" className="not-found">
      <p>404</p>
      <h1>This route has no project attached to it.</h1>
      <Link className="button button-primary" to="/"><ArrowLeft /> Return home</Link>
    </main>
  );
}
