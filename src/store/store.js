import { configureStore } from '@reduxjs/toolkit'
import authReducer from './slices/authSlice.js'
import uiReducer from './slices/uiSlice.js'
import cartReducer from './slices/cartSlice.js'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    ui: uiReducer,
    cart: cartReducer,
  },
})
