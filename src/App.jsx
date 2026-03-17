import { BrowserRouter } from 'react-router-dom'
import { AppProvider } from './context/AppContext.jsx'
import AppRoutes from './routes/AppRoutes.jsx'
import Toast from './components/ui/Toast.jsx'

function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <Toast />
        <AppRoutes />
      </AppProvider>
    </BrowserRouter>
  )
}

export default App
