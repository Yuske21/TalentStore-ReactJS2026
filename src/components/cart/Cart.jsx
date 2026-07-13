/** 1. Importamos el Hook */
import { useCart } from "../../context/CartContext";
import { Link } from "react-router-dom";
import style from "./Cart.module.css"

const Cart = () => {
    /** 2. Obtenemos el estado  'cart' y las funciones que necesitamos del contexto */
    const { cart, clearCart, getCartTotal, removeItem } = useCart();

    /** Si el carrito está vacío, mostramos un mensaje */
    if (cart.length === 0) {
        return (
            <>
                <div className={style.principalContainer2}>
                    <div className={style.principalContainer2}>
                        <h2>Carrito de Compras Vacio</h2>
                        <p>Agrega productos para realizar una compra.</p>
                        <Link to="/productosListado" className="btn_link">Ver Productos</Link>
                    </div>
                </div>
            </>
        )
    }

    const finalizarCompra = () =>{
        clearCart();
        alert("Gracias por su compra");
    }

    /** Si hay productos, los mostramos */
    return (
        <div className={style.principalContainer}>
            <div className={style.titleCart}>
                <h1>Carrito de Compras</h1>
            </div>
            {cart.map((item) => (
                <div key={item.id} className={style.productCard}>
                    <div className={style.imageContainer}>
                        <img src={item.imagen} alt={item.nombre} />
                    </div>
                    <div className={style.infoContainer}>
                        <h3>{item.nombre}</h3>                        
                        <p><strong>Codigo:</strong> {item.id}</p>
                        <p><strong>Precio:</strong> ${item.precio}</p>
                        <p><strong>Stock Disponible:</strong> {item.stock}</p>
                        <p><strong>Cantidad Elegida:</strong> {item.quantity}</p>
                        <p><strong>Subtotal:</strong> ${item.precio * item.quantity}</p>
                    </div>
                    <div className={style.buttonContainer}>
                        <button onClick={() => removeItem(item.id)}>
                            <i className="fa-solid fa-trash-can fa-xl"></i>
                        </button>
                    </div>
                </div>
            ))}
            <div className={style.totalCart}>
                <h3>TOTAL: $ {getCartTotal()}</h3>
                <div>
                    <Link to="/" onClick={() => finalizarCompra()} className="btn_link">Finalizar Compra</Link>
                    <button onClick={clearCart} className="btn_link">Vaciar Carrito</button>
                </div>
            </div>
        </div>
    );
}

export default Cart;