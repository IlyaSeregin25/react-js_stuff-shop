import { MouseEvent, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../features/store';
import {
  changeStateBodyLock,
  changeStateButtonSideBar,
  stateBodyLock,
  stateButtonSadeBar,
  stateModalRegistration,
} from '../../features/app/appSlice';
import {
  getProductById,
  getProductsRelated,
  selectorProduct,
  selectorRelatedProducts,
} from '../../features/products/productsSlice';
import { getCategories } from '../../features/categories/categoriesSlice';
import SideBar from '../SideBar/SideBar';
import Content from '../Content/Content';
import ButtonSideBar from '../UI/ButtonSideBar';
import Product from '../Products/Product';
import { SEMANTIC } from '../../utils/routes';
import { useChangeBodyClassLock } from '../../utils/hooks';
import { IProduct } from '../../interfaces';
import classes from '../../styles/Main.module.css';

function MainProductPage() {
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

  const product = useAppSelector(state => selectorProduct(state));
  const relatedProductsList = useAppSelector(state => selectorRelatedProducts(state));
  const { productId } = useParams();
  useEffect(() => {
    if (productId) {
      dispatch(getProductById(productId));
      dispatch(getProductsRelated(productId));
      dispatch(getCategories());
    }
  }, [dispatch, productId]);

  function isMyProduct(value: unknown): value is IProduct {
    return value instanceof Object && 'title' in value && 'price' in value;
  }

  return (
    <main className={`${classes.main} container`} onClick={disableSideBar}>
      <ButtonSideBar />
      <div className={`${classes.section__sideBar} ${sideBarState ? classes.active : ''}`}>
        <SideBar />
      </div>
      <div className={classes.section__promo}>{isMyProduct(product) && <Product product={product} />}</div>
      <section aria-labelledby={SEMANTIC.RELATED.id}>
        <Content
          content={relatedProductsList}
          title={'Related products'}
          semanticId={SEMANTIC.RELATED.id}
          type={'related_list'}
        />
      </section>
    </main>
  );
}

export default MainProductPage;
