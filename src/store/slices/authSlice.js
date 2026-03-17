import { createSlice } from '@reduxjs/toolkit'

const getUserFromStorage = () => {
  try {
    const stored = localStorage.getItem('sitb_user')
    return stored ? JSON.parse(stored) : null
  } catch {
    return null
  }
}

const initialState = {
  user: getUserFromStorage(),
  isAuthenticated: !!getUserFromStorage(),
  loading: false,
  error: null,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginStart(state) {
      state.loading = true
      state.error = null
    },
    loginSuccess(state, action) {
      state.loading = false
      state.user = action.payload
      state.isAuthenticated = true
      state.error = null
      localStorage.setItem('sitb_user', JSON.stringify(action.payload))
    },
    loginFailure(state, action) {
      state.loading = false
      state.error = action.payload
    },
    logout(state) {
      state.user = null
      state.isAuthenticated = false
      state.loading = false
      state.error = null
      localStorage.removeItem('sitb_user')
    },
    clearError(state) {
      state.error = null
    },
    updateProfile(state, action) {
      state.user = { ...state.user, ...action.payload }
      localStorage.setItem('sitb_user', JSON.stringify(state.user))
    },
  },
})

export const { loginStart, loginSuccess, loginFailure, logout, clearError, updateProfile } = authSlice.actions
export default authSlice.reducer
