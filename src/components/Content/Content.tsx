import { JSX } from 'react';
import ProductsList from '../Products/ProductsList';
import CategoriesList from '../Categories/CategoriesList';
import FilterForm from '../UI/FilterForm';
import classes from '../../styles/Content.module.css';
import { TCategories, TProducts } from '../../interfaces';

interface props {
  content: [] | TProducts | TCategories;
  title: string;
  semanticId: string;
  type: string;
}

function Content({ content, title = 'empty', semanticId = 'empty', type }: props): JSX.Element {
  const Empty = <span>Content list is empty</span>;

  function isMyProducts(value: unknown[]): value is TProducts {
    return value[0] instanceof Object && 'title' in value[0] && 'price' in value[0];
  }
  function isMyCategories(value: unknown[]): value is TCategories {
    return value[0] instanceof Object && 'image' in value[0] && 'name' in value[0];
  }

  return (
    <div className={classes.content}>
      <header className={classes.content__header}>
        <div className={classes.content__header_inner}>
          <h2 className={classes.content__header_title} id={semanticId}>
            {title}
          </h2>
        </div>
      </header>
      <div className={classes.content__body}>
        <div className={classes.content__body_inner}>
          <div className={classes.content__body_info}>
            {type === 'filtred_list' && <FilterForm />}
            {type === 'products_list'
              ? isMyProducts(content) && <ProductsList list={content} amountItems="5" />
              : type === 'categories_list'
                ? isMyCategories(content) && <CategoriesList list={content} amountItems="5" />
                : type === 'filtred_list' || type === 'related_list'
                  ? isMyProducts(content) && <ProductsList list={content} amountItems="10" />
                  : Empty}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Content;
