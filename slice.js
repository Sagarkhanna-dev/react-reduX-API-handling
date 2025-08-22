import { createAsyncThunk } from "@reduxjs/toolkit";
import { createSlice } from "@reduxjs/toolkit";

const fetchData = createAsyncThunk(
    'coin/fetch',
    async(args , thunkAPI) =>{
        try{
            const response = await fetch(`https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=${args}`);
            const data = await response.json();
            return data;
        }
        catch(err){
            return rejectWithValue(err.message);
        }
    }
)

const reactSlicer = createSlice({
    name:'slice1',
    initialState : {data:[] , loading:false , err:null},
    reducers:{},
    extraReducers: (builder) => {
        builder
        .addCase(fetchData.pending , (state) =>{
            state.loading = true;
            state.err = null;
        })
        .addCase(fetchData.fulfilled , (state , action)=>{
            state.data = action.payload;
            state.loading = false;
        })
        .addCase(fetchData.rejected , (state , action) =>{
            state.err = action.payload;
        })
    }
})

export default reactSlicer.reducer;
export {fetchData};