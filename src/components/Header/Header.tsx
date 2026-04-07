import { JSX } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../features/store';
import { changeStateModalRegistration, selectorCurrentUser, stateUserIsLogIn } from '../../features/app/appSlice';
import { ROUTES } from '../../utils/routes';
import AccountBox from '../UI/AccountBox';
import SearchForm from '../UI/SearchForm';
import Person from '../UI/Person';
import Logo from '../UI/Logo';
import LOGO from '../../images/LOGO.svg';
import AVATAR from '../../images/avatar.svg';
import classes from '../../styles/Header.module.css';

function Header(): JSX.Element {
  const dispatch = useAppDispatch();
  const userIsLogIn = useAppSelector(state => stateUserIsLogIn(state));
  const currentUser = useAppSelector(state => selectorCurrentUser(state));
  const navigate = useNavigate();

  function handleOnPerson() {
    if (userIsLogIn) return navigate(ROUTES.PROFILE_PAGE);
    dispatch(changeStateModalRegistration(true));
  }

  return (
    <>
      <header className={classes.header}>
        <div className={`${classes.header__inner} container`}>
          <div className={classes.header__logo}>
            <Logo urlLink={ROUTES.HOME} urlLogo={LOGO} description="Home" />
          </div>
          <div className={classes.header__body}>
            <div className={classes.header__person} onClick={handleOnPerson}>
              {userIsLogIn && currentUser ? (
                <Person url={currentUser.avatar} name={currentUser.name} />
              ) : (
                <Person url={AVATAR} name="Guest" />
              )}
            </div>
            <div className={classes.header__search_form}>
              <SearchForm />
            </div>
            <div className={classes.header__account_box} onClick={handleOnPerson}>
              <AccountBox />
            </div>
          </div>
        </div>
      </header>
    </>
  );
}

export default Header;
