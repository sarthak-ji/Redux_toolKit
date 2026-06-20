import { createSlice } from '@reduxjs/toolkit';

const searchSlice = createSlice({
    name: "Search",
    initialState: {
        query: "",
        activeTab: 'photos',
        results: [],
        loading: false,
        error: null
    },
    reducers: {
        setQuery(state, action){
            state.query = action.payload;
        },
        setLoading(state){
            state.loading = true;
            state.error = null;
        },
        setResults(state, action){
            state.results = action.payload;
            state.loading = false;
        },
        setActiveTab(state, action){
            state.activeTab = action.payload;
        },
        setError(state, action){
            state.error = action.payload;
            state.loading = false;
        },
        clearResults(state){
            state.results = []
        }
    }

});

export const { setQuery, setActiveTab, setError, setLoading, setResults, clearResults } = searchSlice.actions;
export default searchSlice.reducer;