// En src/componentes/ProductosNacionales/ProductosNacionalesDetalle.jsx
import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
// Importaciones clave para obtener un solo documento
import { doc, getDocs, query, collection, where } from 'firebase/firestore';
import { db } from '../../../firebase/config';
import style from './NationalProductsDetail.module.css';
import "../Products.css"
import { useCart } from '../../../context/CartContext';

const NationalProductsDetail = () => {

    const { id } = useParams(); //Tomamos el parámetro id   
    const [producto, setProducto] = useState(null);
    const [cargando, setCargando] = useState(true);    
    const [error, setError] = useState(null);
    const [cantidad, setCantidad] = useState(0);

    // Traemos la función del contexto 
    const { addToCart, getCantidadActual } = useCart();
    // Obtenemos la cantidad YA existente en el carrito desde el contexto
    const cantidadActual = getCantidadActual(id);

    //cambiar el useEffect
    useEffect(() => {
        if (!id) return;

        const cargarDetalleProducto = async () => {
            try {
                const queryId = query(
                    collection(db, "productos nacionales"),
                    where("idProducto", "==", Number(id))
                );

                const resp = await getDocs(queryId);
                if (resp.empty) {
                    console.log("No se encontró el producto");
                    return;
                }

                setProducto({
                    ...resp.docs[0].data(),
                    idFirestore: resp.docs[0].id
                });

            } catch (error) {
                setError(error);
            } finally {
                setCargando(false);
            }
        };

        cargarDetalleProducto();
    }, [id]);

    if (cargando) {
        return <h2>"Cargando Detalle de Productos... "</h2>
    }
    if (error) {
        return <h2>"Error al obtener el producto: " {error}</h2>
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

    /** 
    const originalPrice = producto.descuento !== 0 ? "$ " + producto.precio.toLocaleString("es-AR") : " - ";
    const finalPrice = "$ " + discounted.toLocaleString("es-AR");
    const discountedBox = producto.descuento !== 0 ? <span className="text_box tb_green">{producto.descuento}% OFF</span> : null;*/

    return (
        <>
            <section>
                <div className={style.productsDetail_section}>
                    <h1>Detalle del Producto Nacional</h1>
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
                            {/*<p className="product_price_old">{originalPrice}</p>
                            <div className="product_price_container">
                                <span className="product_price">{finalPrice}</span>{discountedBox}
                            </div>*/}
                            <div className="product_price_container">
                                <span className="product_price">$ {producto.precio}</span>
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
                                    <p>{producto.detalle}</p>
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

export default NationalProductsDetail;