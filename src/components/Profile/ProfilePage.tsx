import { JSX } from 'react';
import Footer from '../Footer/Footer';
import Header from '../Header/Header';
import MainProfilePage from '../Main/MainProfilePage';
import Registration from '../ModalRegistration/Registration';

function ProfilePage(): JSX.Element {
  return (
    <>
      <Registration />
      <Header />
      <MainProfilePage />
      <Footer />
    </>
  );
}

export default ProfilePage;
