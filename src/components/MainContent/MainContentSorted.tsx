import { JSX, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../features/store';
import { getProductsFiltered, selectorFilteredProducts } from '../../features/products/productsSlice';
import { selectorCategories } from '../../features/categories/categoriesSlice';
import Content from '../Content/Content';

function MainContentSorted(): JSX.Element {
  //{ categoryId = '', price_min = '', price_max = '', title = '' }
  const { sortByCategoriesID } = useParams();
  const categoriesAllList = useAppSelector(state => selectorCategories(state));
  const filteredList = useAppSelector(state => selectorFilteredProducts(state));
  const dispatch = useAppDispatch();

  const [category] = categoriesAllList.filter(item => item.id === Number(sortByCategoriesID));

  useEffect(() => {
    dispatch(getProductsFiltered({ categoryId: sortByCategoriesID }));
  }, [dispatch, sortByCategoriesID]);

  return (
    <>
      <section aria-labelledby={category?.name}>
        <Content content={filteredList} title={category?.name} semanticId={category?.name} type={'filtred_list'} />
      </section>
    </>
  );
}

export default MainContentSorted;
