import { JSX } from 'react';
import { Link } from 'react-router-dom';
import { useAppSelector } from '../../features/store';
import { selectorIsLoading } from '../../features/products/productsSlice';
import ProductCard from './ProductCard';
import SceletonList from '../UI/SceletonList';
import { ROUTES } from '../../utils/routes';
import { IProduct, TProducts } from '../../interfaces';
import classes from '../../styles/ProductsList.module.css';

interface props {
  list: TProducts | [];
  amountItems: string;
}

function ProductsList({ list = [], amountItems = '5' }: props): JSX.Element {
  const isLoading = useAppSelector(state => selectorIsLoading(state));

  return (
    <>
      <div className={classes.products__list}>
        {isLoading
          ? Array(5)
              .fill('_')
              .map((_, ind) => <SceletonList key={ind} />)
          : list.length
            ? list.slice(0, Number(amountItems)).map(item => {
                const { id, title, price, images, category } = item as IProduct;
                return (
                  <Link className={classes.products__item} to={`${ROUTES.PRODUCT_PAGE}/${id}`} key={id}>
                    <ProductCard
                      url={images[0]}
                      title={title}
                      subtitle={category.name}
                      oldPrice={Math.floor(price * 0.8)}
                      newPrice={price}
                      purchases={Math.floor(Math.random() * 20 + 1)}
                    />
                  </Link>
                );
              })
            : 'Empty'}
      </div>
    </>
  );
}

export default ProductsList;
