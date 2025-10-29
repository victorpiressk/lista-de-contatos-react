import { createSlice, PayloadAction } from '@reduxjs/toolkit'

type FilterState = {
  term?: string
}

const initialState: FilterState = {
  term: ''
}

const filterSlice = createSlice({
  name: 'filter',
  initialState,
  reducers: {
    setTerm: (state, action: PayloadAction<string>) => {
      state.term = action.payload
    }
  }
})

export const { setTerm } = filterSlice.actions
export default filterSlice.reducer
