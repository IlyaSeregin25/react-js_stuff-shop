import { useEffect } from 'react';
import { useAppDispatch } from '../../features/store';
import { getProducts } from '../../features/products/productsSlice';
import { getCategories } from '../../features/categories/categoriesSlice';
import Header from '../Header/Header';
import Footer from '../Footer/Footer';
import Main from '../Main/Main';
import Registration from '../ModalRegistration/Registration';

function App() {
  const dispatch = useAppDispatch();
  useEffect(() => {
    dispatch(getProducts());
    dispatch(getCategories());
  }, [dispatch]);

  return (
    <>
      <Registration />
      <Header />
      <Main />
      <Footer />
    </>
  );
}

export default App;
