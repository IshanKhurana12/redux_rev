import { configureStore } from '@reduxjs/toolkit'
import quantityManagerReducer from './features/quantityManager'
export const store = configureStore({
  reducer: {
    quantityManager: quantityManagerReducer,
  },
})