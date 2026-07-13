import { useState, useEffect } from "react";
import { db } from "../../firebase/config";
import { collection, addDoc, getDocs, deleteDoc, doc, updateDoc } from "firebase/firestore";
import style from "./CouponManagement.module.css"

function CouponManagement() {
    //States
    const [cupones, setCupones] = useState([]);
    const [nombreCupon, setNombreCupon] = useState("");
    const [descuento, setDescuento] = useState("");

    const estadoInicial = {
        idCupon: "",
        nombre: "",
        descuento: ""
    };

    const [datosForm, setDatosForm] = useState(estadoInicial);
    const [cuponAEditar, setCuponAEditar] = useState(null);

    // Cargar cupones(READ)
    const obtenerCupones = async () => {
        try {
            const respuesta = await getDocs(collection(db, "cupones"));
            const lista = respuesta.docs.map((doc) => ({
                id: doc.id,
                ...doc.data()
            }));
            setCupones(lista);
        } catch (error) {
            console.error("Error al obtener los cupones:", error);
            alert("Ocurrió un error al cargar los cupones.");
        }
    };

    useEffect(() => {
        obtenerCupones();
    }, []);

    // Manejo de los cambios en el formulario
    const manejarCambio = (e) => {
        setDatosForm({
            ...datosForm,
            [e.target.name]: e.target.value
        });
    };

    // Crear o editar un cupón (CREATE o UPDATE)
    const manejarEnvio = async (e) => {
        e.preventDefault();

        if (!datosForm.idCupon || !datosForm.nombre || !datosForm.descuento) {
            alert("Complete todos los campos...");
            return;
        }

        if (datosForm.descuento < 1 || datosForm.descuento > 100) {
            alert("El valor del descuento debe estar entre 1 y 100.");
            return;
        }

        if (cuponAEditar) {
            await updateDoc(
                doc(db, "cupones", cuponAEditar.id),
                {
                    idCupon: Number(datosForm.idCupon),
                    nombre: datosForm.nombre,
                    descuento: Number(datosForm.descuento)
                }
            );
            alert("Se ha actualizado el cupon.");

        } else {
            await addDoc(
                collection(db, "cupones"),
                {
                    idCupon: Number(datosForm.idCupon),
                    nombre: datosForm.nombre,
                    descuento: Number(datosForm.descuento)
                }
            );
            alert("Se creado un nuevo cupon.");
        }

        setDatosForm(estadoInicial);
        setCuponAEditar(null);
        obtenerCupones();
    };

    // Manejar Editar un cupón 
    const editarCupon = (cupon) => {
        setCuponAEditar(cupon);
        setDatosForm({
            idCupon: cupon.idCupon,
            nombre: cupon.nombre,
            descuento: cupon.descuento
        });
    };

    // Eliminar un cupón (DELETE)
    const eliminarCupon = async (id) => {
        const confirmacion = window.confirm("¿Está seguro de que desea eliminar este cupon ? ");
        if (confirmacion) {
            const docRef = doc(db, "cupones", id);
            await deleteDoc(docRef);
        }

        if (cuponAEditar?.id === id) {
            setCuponAEditar(null);
            setDatosForm(estadoInicial);
        }
        obtenerCupones();
    };

    // Cancelar edición
    const cancelarEdicion = () => {
        setCuponAEditar(null);
        setDatosForm(estadoInicial);
    };

    return (
        <>
            <div className={style.principalContainer}>
                <div className={style.formContainer}>
                    <h2>Gestión de Cupones</h2>
                    <form onSubmit={manejarEnvio} className={style.form}>
                        <div>
                            <label>ID Cupon</label>
                            <input
                                type="number"
                                name="idCupon"
                                placeholder="ID del cupon"
                                value={datosForm.idCupon}
                                onChange={manejarCambio}
                                required
                            />
                        </div>
                        <div>
                            <label>Nombre del Cupon</label>
                            <input
                                type="text"
                                name="nombre"
                                placeholder="Ej: Invierno30"
                                value={datosForm.nombre}
                                onChange={manejarCambio}
                                required
                            />
                        </div>
                        <div>
                            <label>Descuento</label>
                            <input
                                type="number"
                                name="descuento"
                                min="1"
                                max="100"
                                placeholder="Descuento"
                                value={datosForm.descuento}
                                onChange={manejarCambio}
                                required
                            />
                        </div>
                        <button type="submit">
                            {cuponAEditar ? "Actualizar Cupón" : "Crear Cupón"}
                        </button>
                        {
                            cuponAEditar &&
                            <button
                                type="button"
                                onClick={cancelarEdicion}
                            >
                                Cancelar
                            </button>
                        }
                    </form>
                </div>
            </div>
            <div className={style.principalListContainer}>
                <div className={style.listContainer}>
                    <h3>Listado de Cupones</h3>
                    <div className={style.listTitle}>
                        <div className={style.title}>Codigo</div>
                        <div className={style.title}>Nombre</div>
                        <div className={style.title}>Descuento</div>
                        <div className={style.title}>Operacion</div>
                    </div>
                    {
                        cupones.map((cupon) => (
                            <div key={cupon.id} className={style.listData}>
                                <div className={style.data}>{cupon.idCupon}</div>
                                <div className={style.data}>{cupon.nombre}</div>
                                <div className={style.data}>{cupon.descuento}</div>
                                <div className={style.data}>
                                    <button onClick={() => editarCupon(cupon)} title="Editar Cupon">
                                        <i className="fa-solid fa-pen-to-square fa-xl"></i>
                                    </button>
                                    -
                                    <button onClick={() => eliminarCupon(cupon.id)} title="Eliminar Cupon">
                                        <i className="fa-solid fa-trash-can fa-lg"></i>
                                    </button>
                                </div>
                            </div>
                        ))
                    }
                </div>
            </div>
        </>
    );
}

export default CouponManagement;