import { useState, useEffect } from 'react';
import { ProductsList } from "./ProductsList"

export function GetProductsList({Mensaje, Destacados}) {

    const [productos, setProductos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetch('/data/products.json')
            .then((respuesta) => {
                if (!respuesta.ok) {
                    throw new Error('No se pudo cargar la informacion de los productos');
                }
                console.log("Respuesta cruda Productos: ", respuesta);
                return respuesta.json();
            })
            .then((datos) => {
                setProductos(datos);
                console.log("Listado de Productos: ", datos);
            })
            .catch((error) => {
                setError(error.message);
            })
            .finally(() => {
                setCargando(false);
            });
    }, []);

    if (cargando) {
        return <p>Cargando productos, por favor espere...</p>
    }
    if (error) {
        return <p>Error detectado: {error}</p>
    }

    const productosFinales = Destacados ? productos.filter(prod => prod.destacado) : productos;

    return (
        <>
            <ProductsList productos={productosFinales} Mensaje={Mensaje}/>
        </>
    );
}