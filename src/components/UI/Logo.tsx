import { Link } from 'react-router-dom';
import classes from '../../styles/ui/Logo.module.css';
import { JSX } from 'react';

interface props {
  urlLink: string;
  urlLogo: string;
  description: string;
}

function Logo({ urlLink, urlLogo, description }: props): JSX.Element {
  return (
    <Link to={urlLink} className={classes.logo} aria-label={description} title={description}>
      <img src={urlLogo} alt="Logo" className={classes.logo__image} width="78" height="32" />
    </Link>
  );
}

export default Logo;
