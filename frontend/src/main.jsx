import { createRoot } from 'react-dom/client'
import Preloader from './components/Preloader.jsx'
import './index.css'
import App from './App.jsx'
import { Provider } from 'react-redux'
import { store } from './redux/store.js'

createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <App />
    <Preloader />
  </Provider>
)
