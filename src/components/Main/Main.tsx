import { MouseEvent, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../features/store';
import {
  changeStateBodyLock,
  changeStateButtonSideBar,
  stateBodyLock,
  stateButtonSadeBar,
  stateModalRegistration,
} from '../../features/app/appSlice';
import SideBar from '../SideBar/SideBar';
import Promo from '../Promo/Promo';
import ButtonSideBar from '../UI/ButtonSideBar';
import Product from '../Products/Product';
import { useChangeBodyClassLock } from '../../utils/hooks';
import { ROUTES } from '../../utils/routes';
import classes from '../../styles/Main.module.css';

function Main() {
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

  const location = useLocation();
  const currentPageURL = location.pathname.replace(/\d/g, '');
  const productPageUrl = ROUTES.PRODUCT_PAGE + '/';

  return (
    <main className={`${classes.main} container`} onClick={disableSideBar}>
      <ButtonSideBar />
      <div className={`${classes.section__sideBar} ${sideBarState ? classes.active : ''}`}>
        <SideBar />
      </div>
      {/* {<div className={classes.section__promo}>{currentPageURL === productPageUrl ? <Product /> : <Promo />}</div>} */}
      <div className={classes.section__promo}>
        <Promo />
      </div>
      <Outlet />
    </main>
  );
}

export default Main;
