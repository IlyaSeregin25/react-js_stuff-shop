import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import axios from 'axios';
import { BASE_URL } from '../../utils/routes';
import { dataReserv } from '../dataReserv';

export const getProducts = createAsyncThunk('products/getProducts', async (userId, thunkAPI) => {
  try {
    /*     
    const response = await axios.get(`${BASE_URL}/products`);
    return response.data; 
    */
    const data = await new Promise((resolve, reject) => setTimeout(() => resolve(dataReserv.products), 100));
    return data;
    //downloading backup data in case of a server error
  } catch (err) {
    console.log(err);
    return thunkAPI.rejectWithValue(err);
  }
});

export const getProductsFiltered = createAsyncThunk('products/getProductsFiltered', async (payload, thunkAPI) => {
  const { categoryId = '', price_min = '1', price_max = '1000000', title = '' } = payload;
  const url = `${BASE_URL}/products/?categoryId=${categoryId}&price_min=${price_min}&price_max=${price_max}&title=${title}`;
  try {
    /* 
    const response = await axios.get(url);
    return response.data; 
    */
    const data = await new Promise((resolve, rej) => {
      setTimeout(() => {
        const info = dataReserv.products.filter(({ category, price, title }) => {
          const flagPrice = Number(price) >= Number(price_min) && Number(price) <= Number(price_max);
          const flagCategories = categoryId ? category.id == categoryId : true;
          const flagTitle = payload.title ? title?.toLowerCase().includes(payload.title?.toLowerCase()) : true;
          return flagPrice && flagCategories && flagTitle;
        });
        resolve(info);
      }, 500);
    });
    return data;
    //downloading backup data in case of a server error
  } catch (err) {
    return thunkAPI.rejectWithValue(err);
  }
});

export const getProductsRelated = createAsyncThunk('products/getProductsRelated', async (id, thunkAPI) => {
  try {
    /*     
    const response = await axios.get(`${BASE_URL}/products/${id}/related`);
    return response.data; 
    */
    const data = await new Promise((resolve, reject) => {
      const product = dataReserv.products.find(elem => elem.id == id);
      const productsFiltered = dataReserv.products.filter(({ category }) => category.id == product.category.id);
      setTimeout(() => resolve(productsFiltered.sort(() => Math.random() - 0.5)), 100);
    });
    return data;
    //downloading backup data in case of a server error
  } catch (err) {
    return thunkAPI.rejectWithValue(err);
  }
});

export const getProductsById = createAsyncThunk('products/getProductsById', async (id, thunkAPI) => {
  try {
    /*     
    const response = await axios.get(`${BASE_URL}/products/${id}`);
    return response.data;
    */
    const data = await new Promise((resolve, reject) =>
      setTimeout(() => resolve(...dataReserv.products.filter(product => product.id == id)), 100),
    );
    return data;
    //downloading backup data in case of a server error
  } catch (err) {
    return thunkAPI.rejectWithValue(err);
  }
});

const productsSlice = createSlice({
  name: 'products',
  initialState: {
    products: [],
    isLoading: false,
    filteredList: [],
    product: {},
    relatedList: [],
  },
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(getProducts.pending, state => {
        state.isLoading = true;
        state.products = dataReserv.products; //downloading backup data in case of a server error
      })
      .addCase(getProducts.fulfilled, (state, action) => {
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
      .addCase(getProductsFiltered.fulfilled, (state, action) => {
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
      .addCase(getProductsById.pending, state => {
        state.isLoading = true;
      })
      .addCase(getProductsById.fulfilled, (state, action) => {
        state.product = action.payload;
        state.isLoading = true;
      })
      .addCase(getProductsById.rejected, () => {});
    builder
      .addCase(getProductsRelated.pending, state => {
        state.isLoading = true;
      })
      .addCase(getProductsRelated.fulfilled, (state, action) => {
        state.relatedList = action.payload;
        state.isLoading = false;
      })
      .addCase(getProductsRelated.rejected, () => {});
  },
});

export default productsSlice.reducer;
export const selectorProducts = state => state.products.products;
export const selectorFilteredProducts = state => state.products.filteredList;
export const selectorProduct = state => state.products.product;
export const selectorRelatedProducts = state => state.products.relatedList;
export const selectorIsLoading = state => state.products.isLoading;
