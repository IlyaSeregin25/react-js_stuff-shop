import React, { JSX } from 'react';
import classes from '../../styles/ui/Button.module.css';

interface props {
  children?: React.ReactNode;
}

function Button({ children, ...rest }: props): JSX.Element {
  return (
    <span {...rest} className={classes.button}>
      {children}
    </span>
  );
}

export default Button;
