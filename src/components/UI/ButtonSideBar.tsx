import { JSX, MouseEvent } from 'react';
import { useAppDispatch, useAppSelector } from '../../features/store';
import { changeStateButtonSideBar, stateButtonSadeBar } from '../../features/app/appSlice';
import ARROWS from '../../images/arrows.svg?react';
import ARROWS2 from '../../images/arrow2.svg?react';
import classes from '../../styles/ui/ButtonSideBar.module.css';

function ButtonSideBar(): JSX.Element {
  const dispatch = useAppDispatch();
  const stateBtn = useAppSelector(state => stateButtonSadeBar(state));

  function onBtnClick(e: MouseEvent<HTMLButtonElement>) {
    dispatch(changeStateButtonSideBar());
    e.stopPropagation();
  }

  return (
    <button className={`${classes.sidebar_button} ${stateBtn ? classes.active : ''}`} onClick={onBtnClick}>
      <ARROWS2 />
    </button>
  );
}

export default ButtonSideBar;
