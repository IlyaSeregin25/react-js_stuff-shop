import { JSX, MouseEvent, useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../features/store';
import {
  changeStateBodyLock,
  changeStateButtonSideBar,
  selectorUserProductsList,
  stateBodyLock,
  stateButtonSadeBar,
  stateModalRegistration,
} from '../../features/app/appSlice';
import { getCategories } from '../../features/categories/categoriesSlice';
import SideBar from '../SideBar/SideBar';
import ButtonSideBar from '../UI/ButtonSideBar';
import Profile from '../Profile/Profile';
import { useChangeBodyClassLock } from '../../utils/hooks';
import classes from '../../styles/Main.module.css';

function MainProfilePage(): JSX.Element {
  const dispatch = useAppDispatch();
  const sideBarState = useAppSelector(state => stateButtonSadeBar(state));
  const modalRegistrationState = useAppSelector(state => stateModalRegistration(state));
  const bodyLockState = useAppSelector(state => stateBodyLock(state));

  useChangeBodyClassLock(bodyLockState);
  useEffect(() => {
    if (sideBarState || modalRegistrationState) {
      dispatch(changeStateBodyLock(true));
    } else {
      dispatch(changeStateBodyLock(false));
    }
  }, [sideBarState, modalRegistrationState]);

  function disableSideBar(e: MouseEvent<HTMLElement>) {
    if (sideBarState) return dispatch(changeStateButtonSideBar());
    e.stopPropagation();
  }
  console.log('main');
  useEffect(() => {
    dispatch(getCategories());
  }, [dispatch]);
  return (
    <main className={`${classes.main} container`} onClick={disableSideBar}>
      <ButtonSideBar />
      <div className={`${classes.section__sideBar} ${sideBarState ? classes.active : ''}`}>
        <SideBar />
      </div>
      <div className={classes.section__promo}>
        <Profile />
      </div>
    </main>
  );
}

export default MainProfilePage;
