import { Link } from 'react-router-dom';

import { Button } from '~components/ui/button';

const NotFound = () => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center">
      <h1 className="text-4xl font-bold">404</h1>
      <p className="mt-2 text-muted-foreground">Page not found</p>
      <Link to="/" className="mt-4">
        <Button>Go back home</Button>
      </Link>
    </div>
  );
};

export default NotFound;
