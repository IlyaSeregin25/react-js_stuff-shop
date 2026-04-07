import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import axios from 'axios';
import { RootState } from '../store';
import { BASE_URL } from '../../utils/routes';
import { dataReserv } from '../dataReserv';
import { IItemsByFiltred, IProduct, TProducts } from '../../interfaces';

export const getProducts = createAsyncThunk('products/getProducts', async (_, thunkAPI) => {
  try {
    /*     
    const response = await axios.get(`${BASE_URL}/products`);
    return response.data; 
    */
    const data = (await new Promise((resolve, reject) => setTimeout(() => resolve(dataReserv.products), 100))) as TProducts;
    return data;
    //downloading backup data in case of a server error
  } catch (err) {
    console.log(err);
    return thunkAPI.rejectWithValue(err);
  }
});

export const getProductsFiltered = createAsyncThunk(
  'products/getProductsFiltered',
  async (payload: IItemsByFiltred, thunkAPI) => {
    const { categoryId = '', price_min = '1', price_max = '1000000', title = '' } = payload;
    const url = `${BASE_URL}/products/?categoryId=${categoryId}&price_min=${price_min}&price_max=${price_max}&title=${title}`;
    try {
      /* 
    const response = await axios.get(url);
    return response.data; 
    */
      const data = (await new Promise((resolve, rej) => {
        setTimeout(() => {
          const info = dataReserv.products.filter(({ category, price, title }) => {
            const flagPrice = Number(price) >= Number(price_min) && Number(price) <= Number(price_max);
            //@ts-ignore
            const flagCategories = categoryId ? category.id == categoryId : true;
            const flagTitle = payload.title ? title?.toLowerCase().includes(payload.title?.toLowerCase()) : true;
            return flagPrice && flagCategories && flagTitle;
          });
          resolve(info);
        }, 500);
      })) as TProducts | [];
      return data;
      //downloading backup data in case of a server error
    } catch (err) {
      return thunkAPI.rejectWithValue(err);
    }
  },
);

export const getProductsRelated = createAsyncThunk('products/getProductsRelated', async (id: string, thunkAPI) => {
  try {
    /*     
    const response = await axios.get(`${BASE_URL}/products/${id}/related`);
    return response.data; 
    */
    const data = (await new Promise((resolve, reject) => {
      const product = dataReserv.products.find(elem => elem.id === Number(id));
      const productsFiltered = dataReserv.products.filter(({ category }) => category.id == product?.category.id);
      setTimeout(() => resolve(productsFiltered.sort(() => Math.random() - 0.5)), 100);
    })) as TProducts | [];
    return data;
    //downloading backup data in case of a server error
  } catch (err) {
    return thunkAPI.rejectWithValue(err);
  }
});

export const getProductById = createAsyncThunk('products/getProductsById', async (id: string, thunkAPI) => {
  try {
    /*     
    const response = await axios.get(`${BASE_URL}/products/${id}`);
    return response.data;
    */
    const data = await new Promise((resolve, reject) =>
      setTimeout(() => resolve(dataReserv.products.find(product => product.id === Number(id))), 100),
    );
    return data;
    //downloading backup data in case of a server error
  } catch (err) {
    return thunkAPI.rejectWithValue(err);
  }
});

interface ItitialState {
  products: TProducts | [];
  isLoading: boolean;
  filteredList: TProducts | [];
  product: IProduct | {};
  relatedList: TProducts | [];
}
const initialState: ItitialState = {
  products: [],
  isLoading: false,
  filteredList: [],
  product: {},
  relatedList: [],
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(getProducts.pending, state => {
        state.isLoading = true;
        state.products = dataReserv.products; //downloading backup data in case of a server error
      })
      .addCase(getProducts.fulfilled, (state, action: PayloadAction<TProducts | []>) => {
        state.products = action.payload;
        state.isLoading = false;
        if (!action.payload || action.payload.length < 1) {
          state.products = dataReserv.products;
        }
      })
      .addCase(getProducts.rejected, state => {
        state.isLoading = false;
        state.products = dataReserv.products; //downloading backup data in case of a server error
      });
    builder
      .addCase(getProductsFiltered.pending, state => {
        state.isLoading = true;
      })
      .addCase(getProductsFiltered.fulfilled, (state, action: PayloadAction<TProducts | []>) => {
        state.filteredList = action.payload;
        state.isLoading = false;
        /*         
        if (!action.payload || action.payload.length < 1) {
          state.filteredList = dataReserv.products;
        } 
        */
      })
      .addCase(getProductsFiltered.rejected, () => {});
    builder
      .addCase(getProductById.pending, state => {
        state.isLoading = true;
      })
      //@ts-ignore
      .addCase(getProductById.fulfilled, (state, action: PayloadAction<IProduct>) => {
        state.product = action.payload;
        state.isLoading = true;
      })
      .addCase(getProductById.rejected, () => {});
    builder
      .addCase(getProductsRelated.pending, state => {
        state.isLoading = true;
      })
      .addCase(getProductsRelated.fulfilled, (state, action: PayloadAction<TProducts | []>) => {
        state.relatedList = action.payload;
        state.isLoading = false;
      })
      .addCase(getProductsRelated.rejected, () => {});
  },
});

export default productsSlice.reducer;
export const selectorProducts = (state: RootState) => state.products.products;
export const selectorFilteredProducts = (state: RootState) => state.products.filteredList;
export const selectorProduct = (state: RootState) => state.products.product;
export const selectorRelatedProducts = (state: RootState) => state.products.relatedList;
export const selectorIsLoading = (state: RootState) => state.products.isLoading;
