import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  toast: null,
  mobileMenuOpen: false,
  searchOpen: false,
  searchQuery: '',
  pageLoading: false,
}

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    showToast(state, action) {
      state.toast = {
        message: action.payload.message,
        type: action.payload.type || 'success',
        id: Date.now(),
      }
    },
    hideToast(state) {
      state.toast = null
    },
    toggleMobileMenu(state) {
      state.mobileMenuOpen = !state.mobileMenuOpen
    },
    closeMobileMenu(state) {
      state.mobileMenuOpen = false
    },
    toggleSearch(state) {
      state.searchOpen = !state.searchOpen
    },
    closeSearch(state) {
      state.searchOpen = false
      state.searchQuery = ''
    },
    setSearchQuery(state, action) {
      state.searchQuery = action.payload
    },
    setPageLoading(state, action) {
      state.pageLoading = action.payload
    },
  },
})

export const {
  showToast, hideToast,
  toggleMobileMenu, closeMobileMenu,
  toggleSearch, closeSearch, setSearchQuery,
  setPageLoading,
} = uiSlice.actions

export default uiSlice.reducer
