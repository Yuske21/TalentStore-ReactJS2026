import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import style from "./ProductsDetail.module.css"
import "./Products.css";
import { useCart } from '../../context/CartContext';

const ProductsDetail = ({ Mensaje }) => {

    const { id } = useParams();
    const [producto, setProducto] = useState(null);
    const [cantidad, setCantidad] = useState(0);
    
    // Traemos la función del contexto 
    const { addToCart, getCantidadActual } = useCart();
    // Obtenemos la cantidad YA existente en el carrito desde el contexto
    const cantidadActual = getCantidadActual(id);

    useEffect(() => {
        fetch("/data/products.json")
            .then(response => response.json())
            .then(data => {
                const productoEncontrado = data.find(p => p.id === parseInt(id));
                setProducto(productoEncontrado);
            })
            .catch(error => console.error("Error al cargar el producto:", error));
    }, [id]);

    if (!producto) {
        return <h2>Cargando detalle del producto...</h2>
    }

    if (!producto.id) {
        return <h2>Producto no encontrado.</h2>
    }

    /** */
    const incrementar = () => {
        if (cantidad < producto.stock) {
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
    const originalPrice = producto.descuento !== 0 ? "$ " + producto.precio.toLocaleString("es-AR") : " - ";
    const finalPrice = "$ " + discounted.toLocaleString("es-AR");
    const discountedBox = producto.descuento !== 0 ? <span className="text_box tb_green">{producto.descuento}% OFF</span> : null;

    return (
        <>
            <section>
                <div className={style.productsDetail_section}>
                    <h1>Detalle del Producto</h1>
                </div>
                <div className={style.productDetail_container}>
                    <div className={style.productDetail_card}>
                        <div className={style.productDetail_img}>
                            <img src={producto.imagen} alt={producto.nombre} style={{ maxWidth: '400px' }} />
                        </div>
                        <div className={style.productDetail_desc}>
                            <p className="text1">Nuevo  |  +50 vendidos</p>
                            <h3 className="productDetail_title">{producto.nombre}</h3>
                            <p className="text1">4.9 ⭐⭐⭐⭐⭐ (16)</p>
                            <p className="text_box tb_blue"> OFERTA IMPERDIBLE </p>
                            <p className="product_price_old">{originalPrice}</p>
                            <div className="product_price_container">
                                <span className="product_price">{finalPrice}</span>{discountedBox}
                            </div>
                            <div className="info_container">
                                <span className="text_green">Envío gratis <i className="fa-solid fa-bolt-lightning"></i> FULL </span>
                                <span className="text_gray">por ser tu primera compra.</span>
                            </div>
                            <p><span className="text_subtitle">Stock Disponible: </span> {producto.stock} unidad/es. </p>
                            <div className="count_container">
                                <button onClick={decrementar}> - </button>
                                <p style={{ margin: '0 10px' }}>{cantidad}</p>
                                <button onClick={incrementar}> + </button>
                            </div>
                            <div className="add_button">
                                <button onClick={handleAddToCart} disabled={cantidadActual === producto.stock}>
                                    <i className="fa-solid fa-cart-shopping"></i> Agregar Al Carrito
                                </button>
                            </div>

                            <div className={style.payment_container}>
                                <div className={style.panel_subtitle}>Medios de Pago</div>
                                <p className={style.pay_title}>Cuotas sin Tarjeta</p>
                                <div className={style.gallery_img}>
                                    <img src="/images/payments/virtualWallet/mercadoPago.svg" alt="" />
                                </div>
                                <p className={style.pay_title}>Tarjetas de Crédito</p>
                                <div className={style.gallery_img}>
                                    <img src="/images/payments/creditCard/visa.svg" alt="" />
                                    <img src="/images/payments/creditCard/americanExpress.svg" alt="" />
                                    <img src="/images/payments/creditCard/masterCard.svg" alt="" />
                                    <img src="/images/payments/creditCard/naranjaX.svg" alt="" />
                                </div>
                                <p className={style.pay_title}>Tarjetas de Debito</p>
                                <div className={style.gallery_img}>
                                    <img src="/images/payments/debitCard/visaDebito.svg" alt="" />
                                    <img src="/images/payments/debitCard/d.svg" alt="" />
                                    <img src="/images/payments/debitCard/masterCardDebito.svg" alt="" />
                                    <img src="/images/payments/debitCard/cabalDebito.svg" alt="" />
                                </div>
                                <p className={style.pay_title}>Efectivo</p>
                                <div className={style.gallery_img}>
                                    <img src="/images/payments/cash/pagoFacil.svg" alt="" />
                                    <img src="/images/payments/cash/rapiPago.svg" alt="" />
                                </div>
                            </div>
                            <div className="info_container">
                                <p><a href="#" className="text_blue"><i className="fa-solid fa-reply"></i> Devolución gratis:</a> Tenés 30 días desde que lo recibís.</p>
                                <p><a href="#" className="text_blue"><i className="fa-solid fa-shield-heart"></i> Compra Protegida:</a> Recibí el producto que esperabas o te devolvemos tu dinero.</p>
                                <p><a href="#" className="text_blue"><i className="fa-solid fa-award"></i> Garantía: </a>6 meses.</p>
                            </div>
                        </div>
                        <div className={style.productDetail_feature}>
                            <div>
                                <div className={style.panel_subtitle}>
                                    <p>Descripcion</p>
                                </div>
                                <div className={style.panel_subContent}>
                                    <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Voluptates et tempore blanditiis!
                                        Tempora neque asperiores totam eaque nisi omnis minus, distinctio, minima rerum porro numquam
                                        dolore! Tempore laborum optio reiciendis!</p>
                                </div>
                            </div>
                            <div>
                                <div className={style.panel_subtitle}>
                                    <p>Caracteristicas del Producto</p>
                                </div>
                                <div className={style.panel_subContent}>
                                    <span className={style.t_bold}>Marca: </span>
                                    <span>XXX-XXX-XXX</span>
                                </div>
                                <div className={style.panel_subContent}>
                                    <span className={style.t_bold}>Modelo: </span>
                                    <span>XXX-XXX-XXX</span>
                                </div>
                                <div className={style.panel_subContent}>
                                    <span className={style.t_bold}>Tipo: </span>
                                    <span>XXX-XXX-XXX</span>
                                </div>
                                <div className={style.panel_subContent}>
                                    <span className={style.t_bold}>Fecha: </span>
                                    <span>XXX-XXX-XXX</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default ProductsDetail;