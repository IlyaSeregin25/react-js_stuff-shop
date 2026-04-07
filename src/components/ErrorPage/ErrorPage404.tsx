import { JSX } from 'react';
import { useRouteError } from 'react-router-dom';

function ErrorPage404(): JSX.Element {
  const error = useRouteError() as { statusText: string; data: string };

  return (
    <div>
      <h1>ERROR</h1>
      <div>
        <p>{error.statusText}</p>
        <p>{error.data}</p>
      </div>
    </div>
  );
}

export default ErrorPage404;
