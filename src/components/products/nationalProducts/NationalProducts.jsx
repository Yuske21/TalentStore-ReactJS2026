import { useState, useEffect } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../../firebase/config";
import style from './NationalProducts.module.css';
import NationalProductCard from "../nationalProductsCard/NationalProductsCard";

const NationalProducts = () => {
    // Estado para guardar los productos de Firestore
    const [productos, setProductos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const obtenerProductos = async () => {
            try {
                const productosDB = collection(db, "productos nacionales"); // Referencia a la colección
                const resp = await getDocs(productosDB); // Consulta a Firestore
                const prod = resp.docs.map((doc) => ({ ...doc.data(), idFirestore: doc.id })); // Transformamos los documentos
                setProductos(prod); // Guardamos en el estado                
            } catch (error) {
                setError(error)
            } finally {
                setCargando(false);
            }
        };
        obtenerProductos();
    }, []);

    if (cargando) {
        return <h2>"Cargando Productos... "</h2>
    }
    if (error) {
        return <h2>"Error al obtener los productos: " {error}</h2>
    }

    return (
        <>
            <div className={style.title_container}>
                <h1>Lista de Productos Nacionales</h1>
            </div>
            <div className={style.principal_container}>
                {productos.length > 0 ? (
                    productos.map((producto) => (
                        <NationalProductCard
                            key={producto.idFirestore}
                            producto={producto}
                        />
                    ))
                ) : (
                    <p>No hay productos.</p>
                )}
            </div>
        </>
        /*<div>
            <h1>Productos Nacionales</h1>
            <div className="lista_productos">
                {productos.length > 0 ? (
                    productos.map((prod) => (
                        <div key={prod.idFirestore}>
                            <img src={prod.imagen} alt={prod.nombre} style={{ width: "100px" }} />
                            <h3>{prod.nombre}</h3>
                            <p>Categoría: {prod.categoria}</p>
                            <p>Precio: ${prod.precio}</p>
                            <p>Stock: {prod.stock}</p>
                            <p>Codigo: {prod.idProducto}</p>
                            <p>Codigo Firestore: {prod.idFirestore}</p>
                            <p>
                                <Link to={`/productosNacionalesDetalle/${prod.idProducto}`}>Ver detalle</Link>
                            </p>
                            <hr />
                        </div>
                    ))
                ) : (
                    <p>Cargando productos...</p>
                )}
            </div>
        </div>*/
    );
};

export default NationalProducts;