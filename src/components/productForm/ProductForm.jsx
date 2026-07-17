import style from "./ProductForm.module.css"

export function ProductForm({ datosForm, manejarCambio, manejarCambioImagen, manejarEnvio, loading, modoEdicion }) {

    return (
        <>
            <section className={style.productCreateForm_container}>
                <form className={style.formStyle} onSubmit={manejarEnvio}>
                    <h2>{
                        modoEdicion
                            ? "Editar Producto"
                            : "Agregar Nuevo Producto"
                    }
                    </h2>
                    <div>
                        <label>Id Producto: </label>
                        <input
                            type="number"
                            placeholder="Ej: 20"
                            name="id" // Atributo clave para identificar el input                            
                            value={datosForm.id}
                            onChange={manejarCambio}
                            required
                        />
                    </div>
                    <div>
                        <label>Nombre: </label>
                        <input
                            type="text"
                            placeholder="Ej: Teclado Mecanico"
                            name="nombre" // Atributo clave para identificar el input                            
                            value={datosForm.nombre}
                            onChange={manejarCambio}
                            required
                        />
                    </div>
                    <div>
                        <label>Categoria: </label>
                        <input
                            type="text"
                            placeholder="Ej: Accesorios"
                            name="categoria" // Atributo clave para identificar el input                            
                            value={datosForm.categoria}
                            onChange={manejarCambio}
                            required
                        />
                    </div>
                    <div>
                        <label>Precio: $ </label>
                        <input
                            type="number"
                            placeholder="Ej: 1000"
                            name="precio" // Atributo clave                            
                            value={datosForm.precio}
                            onChange={manejarCambio}
                            required
                        />
                    </div>
                    <div>
                        <label>Stock: </label>
                        <input
                            type="number"
                            placeholder="Ej: 5"
                            name="stock"
                            value={datosForm.stock}
                            onChange={manejarCambio}
                            required
                        />
                    </div>
                    <div>
                        <label>Detalle: </label>
                        <input
                            type="text"
                            placeholder="Descripcion..."
                            name="detalle"
                            value={datosForm.detalle}
                            onChange={manejarCambio}
                            required
                        />
                    </div>
                    <div>
                        <label>Imagen:</label>
                        <input
                            type="file"
                            placeholder="Ej: http://..."
                            onChange={manejarCambioImagen}
                        />
                    </div>
                    {/*<div>
                        <label>Destacado</label>
                        <input
                            type="checkbox"
                            name="destacado"
                            value={datosForm.destacado}
                            onChange={manejarCambio}
                        />
                    </div>*/}
                    <div className={style.button}>
                        <button type="submit" disabled={loading}>
                            {
                                loading
                                    ? "Procesando..."
                                    : modoEdicion
                                        ? "Actualizar Producto"
                                        : "Crear Producto"
                            }
                        </button>
                    </div>
                </form>
            </section>
        </>
    );
}