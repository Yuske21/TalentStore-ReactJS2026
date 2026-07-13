import { GetProductsList } from "../products/GetProductsList"
import style from "./Inicio.module.css"

function Inicio() {
    return (
        <>
            <section className={style.inicio_container}>
                <div className={style.panel1}>
                    <img src="/images/products/inicio/principal/ima1.webp" alt="" />
                </div>
                <div className={style.panel2}>
                    <span>
                        <p className={style.p_icon}><i className="fa-solid fa-truck-fast"></i></p>
                        <p>Envios a Todo el País</p>
                    </span>
                    <span>
                        <p className={style.p_icon}><i className="fa-solid fa-store"></i></p>
                        <p>Retiro Gratis</p>
                    </span>
                    <span>
                        <p className={style.p_icon}><i className="fa-solid fa-credit-card"></i></p>
                        <p>Medios de Pagos</p>
                    </span>
                    <span>
                        <p className={style.p_icon}><i className="fa-solid fa-headset"></i></p>
                        <p>Centro de Ayuda</p>
                    </span>
                </div>
                <div className={style.panel3}>
                    <span>
                        <a href="#"><img src="/images/products/inicio/category/smartTV.webp" alt="" /></a>
                        <p>Smart TV</p>
                    </span>
                    <span>
                        <a href="#"><img src="/images/products/inicio/category/heladera.webp" alt="" /></a>
                        <p>Heladeras</p>
                    </span>
                    <span>
                        <a href="#"><img src="/images/products/inicio/category/lavado.webp" alt="" /></a>
                        <p>Lavado</p>
                    </span>
                    <span>
                        <a href="#"><img src="/images/products/inicio/category/notebook.webp" alt="" /></a>
                        <p>Notebooks</p>
                    </span>
                    <span>
                        <a href="#"><img src="/images/products/inicio/category/celular.webp" alt="" /></a>
                        <p>Celulares</p>
                    </span>
                    <span>
                        <a href="#"><img src="/images/products/inicio/category/colchon.webp" alt="" /></a>
                        <p>Colchones y Frazadas</p>
                    </span>
                </div>
                <div className={style.panel4}>
                    <div>
                        <a href="#"><img src="/images/products/inicio/principal/ima2.webp" alt="" /></a>
                    </div>
                    <div>
                        <a href="#"><img src="/images/products/inicio/principal/ima3.webp" alt="" /></a>
                    </div>
                </div>
            </section>
            <section>
                <GetProductsList Mensaje="Productos Destacados" Destacados={true} />
            </section>
            <section className={style.panel5}>
                <a href="#"><img src="/images/products/hotSale/ima1.webp" alt="" /></a>
            </section>
        </>
    )
}

export default Inicio;