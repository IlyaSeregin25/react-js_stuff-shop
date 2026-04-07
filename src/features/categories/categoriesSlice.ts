import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import axios from 'axios';
import { RootState } from '../store';
import { BASE_URL } from '../../utils/routes';
import { dataReserv } from '../dataReserv';
import { TCategories } from '../../interfaces';

export const getCategories = createAsyncThunk('categories/getCategories', async (payloud: void, thunkAPI) => {
  try {
    /*     
    const response = await axios.get(`${BASE_URL}/categories`);
    return response.data; 
    */
    const data = new Promise((resolve, reject) => setTimeout(() => resolve(dataReserv.categories), 500));
    return data; //downloading backup data in case of a server error
  } catch (err) {
    console.log(err);
    return thunkAPI.rejectWithValue(err);
  }
});

interface InitialState {
  categories: TCategories | [];
}
const initialState: InitialState = {
  categories: [],
};

const categoriesSlice = createSlice({
  name: 'categories',
  initialState,
  reducers: {},
  extraReducers: buider => {
    //@ts-ignore
    buider.addCase(getCategories.fulfilled, (state, action: PayloadAction<TCategories | []>) => {
      state.categories = action.payload;
      /*         
        if (!action.payload || action.payload.length < 2) {
          state.categories = dataReserv.categories;
        } 
        */
    });
  },
});

export default categoriesSlice.reducer;
export const selectorCategories = (state: RootState) => state.categories.categories;
