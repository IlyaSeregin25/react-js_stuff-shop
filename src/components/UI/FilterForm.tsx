import { ChangeEvent, JSX, useRef, useState } from 'react';
import { Form, useParams } from 'react-router-dom';
import { useAppDispatch } from '../../features/store';
import { getProductsFiltered } from '../../features/products/productsSlice';
import Button from './Button';
import classes from '../../styles/ui/FilterForm.module.css';
//{ categoryId = '', price_min = '', price_max = '', title = '' }
//НЕОБХОДИМ СОВМЕСТНЫЙ ВВОД price_min  price_max , ИНАЧЕ СЕРВЕР НЕ ОТВЕТИТ. По название такой необходимости нет

function FilterForm(): JSX.Element {
  const params = useParams();
  const { sortByCategoriesID } = params;

  const dispatch = useAppDispatch();
  const [input, setInput] = useState({
    name: '',
    minPrice: '',
    maxPrice: '',
  });
  const inputsValueRef = useRef({ ...input });

  function changeInput({ name, value }: { name: string; value: string }) {
    setInput({ ...input, [name]: value });
  }

  function onSubmitForm(e: ChangeEvent<HTMLFormElement>) {
    e.preventDefault();
    dispatch(
      getProductsFiltered({
        categoryId: sortByCategoriesID,
        price_min: input.minPrice.length ? input.minPrice : '1',
        price_max: input.maxPrice.length ? input.maxPrice : '10000000',
        title: input.name,
      }),
    );
    setInput({
      name: '',
      minPrice: '',
      maxPrice: '',
    });
    inputsValueRef.current = { ...input };
  }

  console.log('FilterForm');

  return (
    <Form className={classes.filter_form} onSubmit={onSubmitForm}>
      <input
        type="text"
        className={classes.filter_form__input}
        placeholder={`product name ${inputsValueRef.current.name}`}
        onChange={ev => changeInput({ name: 'name', value: ev.target.value })}
        value={input.name}
      />
      <div className={classes.filter_form__range}>
        <input
          type="text"
          className={classes.filter_form__input}
          placeholder={`Price from ${inputsValueRef.current.minPrice}`}
          onChange={ev => changeInput({ name: 'minPrice', value: ev.target.value })}
          value={input.minPrice}
        />
        <input
          type="text"
          className={classes.filter_form__input}
          placeholder={`Price to ${inputsValueRef.current.maxPrice}`}
          onChange={ev => changeInput({ name: 'maxPrice', value: ev.target.value })}
          value={input.maxPrice}
        />
      </div>
      <button type="submit" className={classes.filter_form__button}>
        <Button>filter</Button>
      </button>
    </Form>
  );
}

//export default FilterForm;
export default FilterForm;
