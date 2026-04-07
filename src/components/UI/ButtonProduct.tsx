import React, { ButtonHTMLAttributes, JSX } from 'react';
import classes from '../../styles/ui/ButtonProduct.module.css';

interface props extends ButtonHTMLAttributes<HTMLButtonElement> {
  type: 'button' | 'submit' | 'reset';
  state: string;
  children?: React.ReactNode;
}

function ButtonProduct({ type = 'button', state, children, ...props }: props): JSX.Element {
  const buttonClass = `${classes.button} ${state === 'active' ? classes.active : classes.disabled}`;

  return (
    <button type={type} className={buttonClass} disabled={state !== 'active' ? true : false} {...props}>
      {children}
    </button>
  );
}

export default ButtonProduct;
