import { useState } from 'react';
import { Link } from 'react-router-dom';
import style from './Products.module.css';
import './Products.css';
import { useCart } from '../../context/CartContext';

export function Products(producto) {

    const [cantidad, setCantidad] = useState(0);
    const [esFavorito, setFavorito] = useState(false);

    const { addToCart, getCantidadActual } = useCart();// Traemos la función del contexto        
    // Obtenemos la cantidad YA existente en el carrito desde el contexto
    const cantidadActual = getCantidadActual(producto.id);

    const marcarFavorito = () => {
        setFavorito(!esFavorito);
    }

    const incrementar = () => {
        if ((cantidad + cantidadActual) < producto.stock) {
            setCantidad(cantidad + 1);
        }
    };
    const decrementar = () => {
        if (cantidad > 0) {
            setCantidad(cantidad - 1);
        }
    };

    const discounted = (producto.precio - ((parseFloat(producto.precio) * (producto.descuento)) / 100));

    // Lógica del Carrito    
    const handleAddToCart = () => {
        if (cantidad === 0) {
            alert(`Debe seleccionar una cantidad mayor al valor 0`);
            return;
        }

        if (cantidadActual === producto.stock) {
            alert("No puedes agregar mas al carrito");
            return;
        }

        addToCart(producto, cantidad);
        alert(`Agregaste ${cantidad} unidades de  ${producto.nombre} al carrito.`)
    }

    /**  */
    const originalPrice = producto.descuento !== 0 ? "$ " + (producto.precio).toLocaleString("es-AR") : " - ";
    const finalPrice = "$ " + discounted.toLocaleString("es-AR");
    const discountedBox = producto.descuento !== 0 ? <span className="text_box tb_green">{producto.descuento}% OFF</span> : null;

    return (
        <>
            <section className={style.product_card}>
                <span onClick={marcarFavorito} className={style.favourite}>
                    {esFavorito ? '⭐' : '😒'}
                </span>
                <Link to={`/productosDetalle/${producto.id}`}>
                    <img src={producto.imagen} alt={producto.imagen} />
                    <div className="product_title_container">
                        <h3 className="product_title">{producto.nombre}</h3>
                    </div>
                    <div className="product_price_old"><p>{originalPrice}</p></div>
                    <div className="product_price_container">
                        <span className="product_price">{finalPrice}</span>
                        {discountedBox}
                    </div>
                </Link>

                <p>
                    <span className="text_subtitle">Stock Disponible: </span> {producto.stock} unidad/es.
                </p>
                <p>
                    <span className="text_subtitle">Agregaste </span>{cantidadActual} unidad/es.
                </p>
                <div className="count_container">
                    <button onClick={decrementar}> - </button>
                    <p style={{ margin: '0 10px' }}>{cantidad}</p>
                    <button onClick={incrementar}> + </button>
                </div>
                <div>
                    <div className="add_button">
                        <button onClick={handleAddToCart} disabled={cantidadActual === producto.stock}>
                            <i className="fa-solid fa-cart-shopping"></i> Agregar Al Carrito
                        </button>
                    </div>
                    <div className="info_container">
                        <span className="text_green">Envío gratis <i className="fa-solid fa-bolt-lightning"></i> FULL </span>
                        <span className="text_gray">por ser tu primera compra.</span>
                    </div>
                </div>
            </section>
        </>
    );
}