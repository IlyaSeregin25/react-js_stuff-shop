import { Link } from 'react-router-dom';
import CategoryCard from './CategoryCard';
import { ROUTES } from '../../utils/routes';
import classes from '../../styles/CategoriesList.module.css';

function CategoriesList({ list = [], amountItems = '5' }) {
  return (
    <div className={classes.categories__list}>
      {list.length
        ? list.slice(0, amountItems).map(item => {
            const { name, image, id } = item;
            return (
              <Link className={classes.categories__item} to={`${ROUTES.SORT_BY_CATEGORIES}/${id}`} key={id}>
                <CategoryCard url={image} title={name} />
              </Link>
            );
          })
        : 'Empty'}
    </div>
  );
}

export default CategoriesList;
