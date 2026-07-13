import { GetEmployeesList } from "../../employees/GetEmployeesList";
import style from "./Footer.module.css"

function Footer() {
    return (
        <>
            <footer className={style.footer}>
                <GetEmployeesList />

                <section className={style.prefooter_container}>
                    <div className={style.prefooter_box}>
                        <img src="/images/logo.png" alt="logo" />
                        <h3><i className="fa-solid fa-location-dot"></i> Ubicación</h3>
                        <p>Avda. Olazabal 2101</p>
                        <p>Ciudad Autónoma de Buenos Aires</p>
                        <p>Buenos Aires - Argentina</p>
                    </div>
                    <div className={style.prefooter_box}>
                        <h3><i className="fa-solid fa-map-location-dot"></i> Como llegar</h3>
                        <iframe
                            src="https://www.google.com/maps?q=-34.558770, -58.455916&output=embed"
                            width="100%"
                            height="200"
                            style={{ border: 0, padding: "4px 0" }}
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Ubicación Colegio Santa Rita"
                        />
                    </div>
                    <div className={style.prefooter_box}>
                        <h3><i className="fa-solid fa-square-phone"></i> Contacto</h3>
                        <p><i className="fa-solid fa-phone-volume"></i> 015262626</p>
                        <p><i className="fa-brands fa-whatsapp"></i> 0115232323</p>
                        <p><i className="fa-regular fa-envelope"></i> talent.store@talent.com</p>
                    </div>
                    <div className={style.prefooter_box}>
                        <h3><i className="fa-solid fa-hashtag"></i> Redes Sociales</h3>
                        <a href="#" target="_blank" rel="noopener noreferrer">
                            <i className="fa-brands fa-facebook fa-xl"></i>
                        </a>
                        <a href="#" target="_blank" rel="noopener noreferrer">
                            <i className="fa-brands fa-square-instagram fa-xl"></i>
                        </a>
                        <a href="https://" target="_blank" rel="noopener noreferrer">
                            <i className="fa-brands fa-x-twitter fa-xl"></i>
                        </a>
                        <a href="http://" target="_blank" rel="noopener noreferrer">
                            <i className="fa-brands fa-tiktok fa-xl"></i>
                        </a>
                        <a href="#" target="_blank" rel="noopener noreferrer">
                            <i className="fa-brands fa-whatsapp fa-xl"></i>
                        </a>
                        <a href="mailto:talent.store@talent.com?subject=Consulta&body=Hola%20quisiera%20información" target="_blank" rel="noopener noreferrer">
                            <i className="fa-regular fa-envelope fa-xl"></i>
                        </a>
                    </div>
                </section>
                <section className={style.final_footer}>
                    <div className={style.terms}>
                        <a href="#">Términos del Servicio</a> | 
                        <a href="#">Política de Privacidad</a> | 
                        <a href="#">Contactenos</a>
                    </div>
                    <div className={style.copyright}>
                        <p>&copy; 2026 Talent Store - Derechos reservados</p>
                    </div>
                    
                </section>
            </footer>
        </>
    )
}

export default Footer;