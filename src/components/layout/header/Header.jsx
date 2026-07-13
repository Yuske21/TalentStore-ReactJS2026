import style from './Header.module.css';
/** Importamos Link */
import { Link } from 'react-router-dom';
/** Importamos nuestro custom Hook */
import { useCart } from "../../../context/CartContext";
import { useAuth } from '../../../context/AuthContext';
import { useState } from 'react';

function Header() {
    // Usamos el hook para acceder a la funcion
    const { getCartQuantity } = useCart();
    const totalItems = getCartQuantity();
    // menu desplegable
    const [menuAbierto, setMenuAbierto] = useState(false);
    //Agregamos los datos de autenticacion
    const { user, logout } = useAuth();

    return (
        <>
            <div className={style.header_container1}>
                <div>
                    <p><i className="fa-solid fa-location-dot"></i> Buenos Aires - Argentina</p>
                    <div className={style.header_social}>
                        <a href="#" target="_blank" rel="noopener noreferrer">
                            <i className="fa-brands fa-facebook"></i>
                        </a>
                        <a href="#" target="_blank" rel="noopener noreferrer">
                            <i className="fa-brands fa-square-instagram"></i>
                        </a>
                        <a href="#" target="_blank" rel="noopener noreferrer">
                            <i className="fa-brands fa-tiktok"></i>
                        </a>
                        <a href="#" target="_blank" rel="noopener noreferrer">
                            <i className="fa-brands fa-whatsapp"></i>
                        </a>
                        <a href="#" target="_blank" rel="noopener noreferrer">
                            <i className="fa-regular fa-envelope"></i>
                        </a>
                    </div>
                </div>
                <div className={style.panelUser}>
                    {user ? (
                        <>
                            <span>{user.email}!</span>
                            <Link to="/" onClick={logout}>
                                <i className="fa-solid fa-right-from-bracket fa-xl"></i>
                            </Link>
                        </>
                    ) : (
                        <>
                            <Link to="/registro" title="Crear una cuenta">
                                <span>Registrarse</span>
                            </Link>
                            <Link to="/login" title="Iniciar Sesion">
                                <i className="fa-solid fa-circle-user fa-xl"></i>
                            </Link>
                        </>
                    )}
                </div>
            </div>
            <header className={style.header_container2}>
                <div className={style.header}>
                    <Link to="/" className={style.logo}>
                        <img src="/images/logo.png" alt="logo" />
                        <h3>TALENT STORE</h3>
                    </Link>                    
                    <nav className={`${style.navMenu} ${menuAbierto ? style.open : ""}`} >
                        <Link to="/" onClick={() => setMenuAbierto(false)} className={style.forLink}>Inicio</Link>
                        <Link to="/productosListado" onClick={() => setMenuAbierto(false)}>Productos</Link>
                        <Link to="/productosNacionales" onClick={() => setMenuAbierto(false)}>Prod. Nac.</Link>                          
                        {user?.rol === 'admin' && (
                                    <>
                                        <Link to="/gestionCupones" onClick={() => setMenuAbierto(false)}>Gest.Cup </Link>
                                        <Link to="/gestionProducto" onClick={() => setMenuAbierto(false)}>Gest.Prod </Link>
                                    </>                               
                        )}
                    </nav>
                    <div className={style.login_cart}>                        
                        <div className={style.cart}>
                            <Link to="/carrito">
                                <i className="fa-solid fa-cart-shopping fa-xl"></i>
                                <div className={style.circle_cart}>{totalItems}</div>
                            </Link>
                        </div>
                    </div>
                    <button
                        className={`${style.hamburger} ${menuAbierto ? style.activo : ""}`}
                        onClick={() => setMenuAbierto(!menuAbierto)}
                    >
                        <span className={style.line}></span>
                        <span className={style.line}></span>
                        <span className={style.line}></span>
                    </button>
                </div>
            </header>
        </>
    );
}

export default Header;


/*return (
        <>
            <header>
                <div className={style.header_container1}>
                    <p><i className="fa-solid fa-location-dot"></i> Buenos Aires - Argentina</p>
                    <div className={style.header_social}>
                        <a href="https://" target="_blank" rel="noopener noreferrer">
                            <i className="fa-brands fa-facebook"></i>
                        </a>
                        <a href="https://" target="_blank" rel="noopener noreferrer">
                            <i className="fa-brands fa-square-instagram"></i>
                        </a>
                        <a href="http://" target="_blank" rel="noopener noreferrer">
                            <i className="fa-brands fa-tiktok"></i>
                        </a>
                        <a href="http://" target="_blank" rel="noopener noreferrer">
                            <i className="fa-brands fa-whatsapp"></i>
                        </a>
                        <a href="http://" target="_blank" rel="noopener noreferrer">
                            <i className="fa-regular fa-envelope"></i>
                        </a>
                    </div>
                </div>
                <div className={style.header_container2}>
                    <div className={style.header_title}>
                        <Link to="/" className={style.forLink}>
                            <img src="/images/logo.png" alt="logo" />
                            <h1>TALENT STORE</h1>
                        </Link>
                    </div>
                    <div className={style.nav_box}>
                        <Nav />
                        <div className={style.login_cart}>
                            <div>
                                <a href="#"><i className="fa-solid fa-user fa-lg"></i> Ingresar </a>
                            </div>
                            <div className={style.cart}>
                                <Link to="/carrito">
                                    <i className="fa-solid fa-cart-shopping fa-xl"></i>
                                    <div className={style.circle_cart}>{totalItems}</div>
                                </Link>
                            </div>
                        </div>
                        <button className={style.hamburger} id="hamburger">
                            ☰
                        </button>
                    </div>
                </div>
            </header >
        </>
    ) */