import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../../../context/CartContext";
import style from './NationalProductsCard.module.css';
import "../Products.css";

const NationalProductCard = ({ producto }) => {

    const [cantidad, setCantidad] = useState(0);
    const [esFavorito, setFavorito] = useState(false);

    const { addToCart, getCantidadActual } = useCart();// Traemos la función del contexto        
    // Obtenemos la cantidad YA existente en el carrito desde el contexto
    const cantidadActual = getCantidadActual(producto.id);

    const marcarFavorito = () => {
        setFavorito(!esFavorito);
    };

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

    const handleAddToCart = () => {

        if (cantidad === 0) {
            alert("Debe seleccionar una cantidad mayor a 0.");
            return;
        }

        if (cantidadActual === producto.stock) {
            alert("No puedes agregar más unidades al carrito.");
            return;
        }

        addToCart(producto, cantidad);
        alert(`Agregaste ${cantidad} unidad/es de ${producto.nombre} al carrito.`);
    };

    return (
        <>
            <section className={style.product_card}>
                <span onClick={marcarFavorito} className={style.favourite}>
                    {esFavorito ? '⭐' : '😒'}
                </span>
                <Link to={`/productosNacionalesDetalle/${producto.idProducto}`}>
                    <img src={producto.imagen} alt={producto.nombre} />
                    <div className="product_title_container">
                        <h3 className="product_title">{producto.nombre}</h3>
                    </div>
                    <div className="product_price_old"><p>{producto.precio}</p></div>
                    <div className="product_price_container">
                        <span className="product_price">{ }</span>
                        {producto.precio}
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
};

export default NationalProductCard;