/** 
* useState → para guardar y actualizar el carrito.
* useContext → para poder consumir el contexto desde los componentes.
* createContext → para crear el contexto.
*/
import { useState, useContext, createContext } from "react";

/**Creación del contexto*/
export const CartContext = createContext();

/** Custom Hook useCart*/
export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error("useCart debe ser usado dentro de un CartProvider");
    }
    return context;
}

/** CartProvider es un componente especial que envolverá a toda tu app
 * Dentro, usamor un useState([]), el carrito arranca vacío.
*/
export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState([]);

    /** Creacion de las funciones que manejan el carrito */
    /** a)- agregar al carrito */
    const addToCart = (product, quantity) => {
        const itemInCart = cart.find(item => item.id === product.id)
        if (itemInCart) {
            const updateCart = cart.map(item => item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item);
            setCart(updateCart);
        } else {
            setCart(prevCart => [...prevCart, { ...product, quantity }])
        }
    }

    /** b)- limpia el carrito(vacía) */
    const clearCart = () => {
        setCart([]);
    }

    /** c)- suma todas las cantidades para mostrar total de productos en icono del carrito */
    const getCartQuantity = () => {
        return cart.reduce((acc, item) => acc + item.quantity, 0);
    }

    /** d)- suma total de los precios de los productos del carrito */
    const getCartTotal = () => {
        return cart.reduce((acc, item) => acc + item.precio * item.quantity, 0);
    }

    /** e)- Obtener la cantidad de un item específico */
    const getCantidadActual = (productId) => {
        const item = cart.find(item => item.id === productId);
        return item ? item.quantity : 0;
    };

    /** f)- Obtener la cantidad de un item específico */
    const removeItem = (productId) => {
        const updatedCart = cart.filter(item => item.id !== productId);
        setCart(updatedCart);
    };

    /** g)- verificamos si un producto ya está en el carrito */
    const isInCart = (productId) => {
        return cart.some(item => item.id === productId);
    };

    return (
        <CartContext.Provider
            value={{
                cart,                
                addToCart,
                clearCart,
                getCartQuantity,
                getCartTotal,
                getCantidadActual, // <-- Exportamos la nueva función e
                removeItem, // <-- Exportamos la nueva función f
                isInCart // <-- Exportamos la nueva función g
            }}>
            {children}
        </CartContext.Provider>
    )
}    
