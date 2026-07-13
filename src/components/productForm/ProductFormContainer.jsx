/*import { ProductForm } from "./ProductForm";
import { useState } from "react";
import { getFirestore, collection, addDoc } from 'firebase/firestore' // De firebase

export function ProductFormContainer() {

    const [datosForm, setDatosForm] = useState({
        idProducto: 0,
        nombre: '',
        precio: 0,
        stock: 0
    });

    const [imagenFile, setImagenFile] = useState(null);

    const [loading, setLoading] = useState(false);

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

    // Manejar envio 
    const manejarEnvio = async (evento) => {
        evento.preventDefault();

        if (!imagenFile) {
            alert("Por favor, selecciona una imagen para el producto.")
            return;
        }

        const apiKey = "7109fe1c13f32fcd8faf276f32a3ac22";
        const formData = new FormData();
        formData.append('image', imagenFile);

        try {
            console.log("subiendo imagen a Imgbb.com");
            const respuestaImgbb = await
                fetch(`https://api.imgbb.com/1/upload?key=${apiKey}`, {
                    method: 'POST',
                    body: formData
                });

            const datosImgbb = await respuestaImgbb.json();

            if (datosImgbb.success) {
                console.log("Imagen subida con éxito. URL:", datosImgbb.data.url);
                alert("Imagen subida con éxito al servidor de Imgbb.");

                const productoCompleto = {
                    ...datosForm,
                    imagen: datosImgbb.data.url
                };
                console.log("Enviando producto a Firebase", productoCompleto);
                
                // Firestore 
                const db = getFirestore(); // Obtenemos la instancia de la base de datos                
                const productosCollection = collection(db, "productos nacionales"); // Apuntamos a la colección "productos" (si no existe, se crea)
                await addDoc(productosCollection, productoCompleto); // Agregamos el nuevo documento a la colección                
            } else {
                throw new Error("La subida de la imagen a Imgbb falló.")
            }
        } catch (error) {
            console.error("Error en el proceso de envío:", error);
            alert("Hubo un error al subir la imagen. Por favor, intenta de nuevo.");
        }
    };

    return (
        <>
            <ProductForm
                datosForm={datosForm}
                manejarCambio={manejarCambio}
                manejarCambioImagen={manejarCambioImagen}
                manejarEnvio={manejarEnvio}
            />
        </>
    )
}*/
