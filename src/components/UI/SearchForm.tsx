import { JSX, useEffect, useState } from 'react';
import { Form, Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../features/store';
import { getProductsFiltered, selectorFilteredProducts, selectorIsLoading } from '../../features/products/productsSlice';
import { ROUTES } from '../../utils/routes';
import { useThrottle } from '../../utils/hooks';
import classes from '../../styles/ui/SearchForm.module.css';

function SearchForm(): JSX.Element {
  const dispatch = useAppDispatch();
  const [value, setValue] = useState('');
  const productsFilteredList = useAppSelector(state => selectorFilteredProducts(state));
  const [isActive, setIsActive] = useState(false);
  const isLoading = useAppSelector(state => selectorIsLoading(state));
  const defferedVal = useThrottle(value, 500);

  useEffect(() => {
    dispatch(getProductsFiltered({ title: defferedVal }));
  }, [dispatch, defferedVal]);

  useEffect(() => {
    setIsActive(isLoading);
  }, [isLoading]);

  function changeSearchValue(value: string) {
    setValue(value);
    setIsActive(true);
  }

  return (
    <Form className={classes.search_form}>
      <input
        className={classes.search_form__input}
        type="search"
        placeholder="Search for anything..."
        autoComplete="off"
        name="search"
        value={value}
        onChange={e => changeSearchValue(e.target.value)}
      />
      <button type="button" className={classes.search_form__button}>
        <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" width="13" height="13" viewBox="0 0 50 50">
          <path d="M 21 3 C 11.621094 3 4 10.621094 4 20 C 4 29.378906 11.621094 37 21 37 C 24.710938 37 28.140625 35.804688 30.9375 33.78125 L 44.09375 46.90625 L 46.90625 44.09375 L 33.90625 31.0625 C 36.460938 28.085938 38 24.222656 38 20 C 38 10.621094 30.378906 3 21 3 Z M 21 5 C 29.296875 5 36 11.703125 36 20 C 36 28.296875 29.296875 35 21 35 C 12.703125 35 6 28.296875 6 20 C 6 11.703125 12.703125 5 21 5 Z"></path>
        </svg>
      </button>{' '}
      <div className={value.length ? `${classes.search_form__box} ${classes.active}` : classes.search_form__box}>
        <div className={isActive ? `${classes.opacity_box} ${classes.opacity_box_active}` : classes.opacity_box}></div>
        {productsFilteredList.length && value.length > 0
          ? productsFilteredList.map(card => {
              return (
                <Link
                  className={classes.search_form__item}
                  to={`${ROUTES.PRODUCT_PAGE}/${card.id}`}
                  onClick={() => setValue('')}
                  key={card.id}
                >
                  <div
                    className={classes.search_form__item_img}
                    style={{
                      backgroundImage: `url(${card.images[0]})`,
                    }}
                  ></div>
                  <div className={classes.search_form__item_text}>{card.title}</div>
                </Link>
              );
            })
          : ''}
      </div>
    </Form>
  );
}

export default SearchForm;
