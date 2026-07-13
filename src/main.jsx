import { BrowserRouter } from 'react-router-dom'
import { createRoot } from 'react-dom/client'
import { CartProvider } from './context/CartContext.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
    <BrowserRouter>
        <AuthProvider>
            <CartProvider> {/** Envolvemos la App */}
                <App />
            </CartProvider>
        </AuthProvider>
    </BrowserRouter>
)
