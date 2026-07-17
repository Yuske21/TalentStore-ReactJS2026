// src/componentes/Gestion/Gestion.jsx
import { useState, useEffect } from 'react';
import { db } from '../../firebase/config';
import { doc, collection, getDocs, deleteDoc, addDoc, updateDoc } from "firebase/firestore";
import { ProductForm } from '../productForm/ProductForm';
import style from './ProductManagement.module.css'

const ProductManagement = () => {
    const [productos, setProductos] = useState([]);

    const estadoInicialForm = {
        id: "",
        nombre: "",
        categoria: "",
        precio: "",
        stock: "",
        detalle: "",
        imagen: "",
        destacado: false
    };

    const [datosForm, setDatosForm] = useState(estadoInicialForm);
    
    const [imagenFile, setImagenFile] = useState(null);

    const [loading, setLoading] = useState(false);

    const [productoAEditar, setProductoAEditar] = useState(null);

    const [imagenSeleccionada, setImagenSeleccionada] = useState(null);

    const manejarCambio = (evento) => {
        const { name, value } = evento.target;
        setDatosForm({
            ...datosForm,
            [name]: value
        });
    };

    const manejarCambioImagen = (evento) => {
        setImagenFile(evento.target.files[0])
    }

    const manejarEnvio = async (evento) => {
        evento.preventDefault();

        if (!imagenFile && !productoAEditar) {
            alert("Por favor, selecciona una imagen para el producto.")
            return;
        }

        setLoading(true);

        let urlImagen = datosForm.imagen;

        try {
            if (imagenFile) {
                console.log("Subiendo imagen a Imgbb...");
                const apiKey = "7109fe1c13f32fcd8faf276f32a3ac22";
                const formData = new FormData();
                formData.append('image', imagenFile);

                const respuestaImgbb = await
                    fetch(`https://api.imgbb.com/1/upload?key=${apiKey}`, {
                        method: 'POST',
                        body: formData
                    });

                const datosImgbb = await respuestaImgbb.json();

                if (datosImgbb.success) {
                    console.log("Imagen subida con éxito. URL:", datosImgbb.data.url);
                    urlImagen = datosImgbb.data.url;
                } else {
                    throw new Error("La subida de la imagen a Imgbb falló.")
                }
            }

            /*
            const productoCompleto = {
                ...datosForm,
                imagen: urlImagen
            };*/

            const productoCompleto = {
                idFirestore: datosForm.idFirestore, // lo coloco xq sino me sale error porque no identifica la existencia de este campo en elupdate
                id: Number(datosForm.id),
                nombre: datosForm.nombre.trim(),
                categoria: datosForm.categoria.trim(),
                precio: Number(datosForm.precio),
                stock: Number(datosForm.stock),
                detalle: datosForm.detalle.trim(),
                imagen: urlImagen,
                destacado: datosForm.destacado
            };

            /*** Firestore ***/            
            const productosCollection = collection(db, "productos nacionales"); // Apuntamos a la colección "productos" (si no existe, se crea)

            //Destructuring para quitar y no guarde el idFirestore
            const { idFirestore, ...datosActualizados } = productoCompleto;

            /* Si vamos a editar */
            if (productoAEditar) {                
                //Se realiza la actualizacion
                const docRef = doc(db, "productos nacionales", idFirestore);
                await updateDoc(docRef, datosActualizados);
                alert("Producto actualizado correctamente");
            } else {
                await addDoc(productosCollection, datosActualizados); // Hacemos el alta del nuevo producto
            }

            await cargarProductos(); // Recargamos los productos despues de crear o modificar un producto

            setDatosForm(estadoInicialForm);
            setImagenFile(null);
            setProductoAEditar(null);

        } catch (error) {
            console.error("Error en el proceso de envío:", error);
            alert("Hubo un error al subir la imagen. Por favor, intenta de nuevo.");
        } finally {
            setLoading(false);
        }
    };

    const cargarProductos = async () => {
        const productosRef = collection(db, "productos nacionales"); // Ajustar "productos" al nombre de tu colección
        const resp = await getDocs(productosRef);
        setProductos(
            resp.docs.map((doc) => ({ ...doc.data(), idFirestore: doc.id }))
        );
    };

    useEffect(() => {
        cargarProductos();
    }, []);

    /*** Funcion Delete ***/
    const handleDelete = async (idFirestore) => {
        console.log("Id Delete ", idFirestore)
        const confirmacion = window.confirm("¿Está seguro de que desea eliminar este producto ? ");
        if (confirmacion) {
            const docRef = doc(db, "productos nacionales", idFirestore);
            await deleteDoc(docRef);
            // Actualizamos el estado local para reflejar el cambio en la UI inmediatamente.
            setProductos(productos.filter(prod => prod.idFirestore !== idFirestore));
            alert("Producto eliminado.");
        }
    };

    /*** Funcion Editar***/
    const manejarEditar = (producto) => {
        console.log("Producto: ", producto);
        setProductoAEditar(producto);
        setDatosForm(producto);
    };

    const modoEdicion = productoAEditar !== null;

    return (
        <>
            <div>
                <ProductForm
                    datosForm={datosForm}
                    manejarCambio={manejarCambio}
                    manejarCambioImagen={manejarCambioImagen}
                    manejarEnvio={manejarEnvio}
                    loading={loading}
                    modoEdicion={modoEdicion}
                />
            </div>
            <div className={style.principalListContainer}>
                <div className={style.listContainer}>
                    <h3>Lista de Productos</h3>
                    <div className={style.listTitle}>
                        <div className={style.title}>Imagen</div>
                        <div className={style.title}>Codigo</div>
                        <div className={style.title}>Nombre</div>
                        <div className={style.title}>Cantidad</div>
                        <div className={style.title}>Precio</div>
                        <div className={style.title}>Categoria</div>
                        <div className={style.title}>Operacion</div>
                    </div>
                    {productos.map((prod) => (
                        <div key={prod.idFirestore} className={style.listData}>
                            <div className={style.data}>
                                <img src={prod.imagen} width="50" onClick={() => setImagenSeleccionada(prod.imagen)} />
                            </div>
                            <div className={style.data}>{prod.id}</div>
                            <div className={style.data}>{prod.nombre}</div>
                            <div className={style.data}>{prod.stock}</div>
                            <div className={style.data}>$ {prod.precio}</div>
                            <div className={style.data}>{prod.categoria}</div>
                            <div className={style.data}>
                                <button onClick={() => manejarEditar(prod)} title="Editar Producto">
                                    <i className="fa-solid fa-pen-to-square fa-xl"></i>
                                </button>
                                -
                                <button onClick={() => handleDelete(prod.idFirestore)} title="Eliminar Producto">
                                    <i className="fa-solid fa-trash-can fa-lg"></i>
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            {imagenSeleccionada && (
                <div
                    className={style.modalImagen}
                    onClick={() => setImagenSeleccionada(null)}
                >
                    <img
                        src={imagenSeleccionada}
                        alt="Imagen ampliada"
                        className="imagenGrande"
                        width="380"
                    />
                </div>
            )}
        </>

    );
};
export default ProductManagement;