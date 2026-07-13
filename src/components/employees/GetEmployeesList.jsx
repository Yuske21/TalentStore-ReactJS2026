import { useState, useEffect } from "react";
import Employees from "./Employees";
import style from "./GetEmployeesList.module.css";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../firebase/config";

export function GetEmployeesList() {

    const [empleados, setEmpleados] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const obtenerEmpleados = async () => {
            try {
                const empleadosDB = collection(db, "equipo");
                const resp = await getDocs(empleadosDB);
                const empleados = resp.docs.map((doc) => ({ ...doc.data(), id: doc.id }));
                setEmpleados(empleados);
            } catch (error) {
                setError(error);                
            } finally{
                setCargando(false);
            }
        };
        obtenerEmpleados();
    }, []);

    if(cargando){
        return <h2>"Cargando Empleados... "</h2>
    }
    if(error){
        return <h2>"Error al obtener los empleados: " {error}</h2>
    }

    return (
        <>
            <h1>Nuestros Profesionales</h1>
            <div className={style.employees_container}>
                {empleados.map((empl) => (
                    <Employees key={empl.id} {...empl} />
                ))}
            </div>
        </>
    );
}


/************************* */
/*** PARA CONSUMIR UNA API */
/************************* */

/*import { useState, useEffect } from 'react';
import Employees from "./Employees";
import style from "./GetEmployeesList.module.css";

export function GetEmployeesList() {

    const [empleados, setEmpleados] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {

        const controller = new AbortController();

        const cargarEmpleados = async () => {
            try {
                setCargando(true);
                const respuesta = await fetch('/data/employees.json', { signal: controller.signal });
                if (!respuesta.ok) {
                    throw new Error(
                        'No se pudo cargar la información de los empleados'
                    );
                }

                const datos = await respuesta.json();
                setEmpleados(datos);
            } catch (error) {
                // Ignoramos errores por cancelación
                if (error.name !== 'AbortError') {
                    setError(error.message);
                }
            } finally {
                setCargando(false);
            }
        };

        cargarEmpleados();


        // Cleanup        
        return () => {
            //Si React desmonta el componente antes de terminar el fetch, se ejecuta:
            controller.abort();
        };

    }, []);

    if (cargando) {
        return <p>Cargando Empleados, por favor espere...</p>;
    }

    if (error) {
        return <p>Error detectado: {error}</p>;
    }

    return (
        <>
            <h1>Nuestros Profesionales</h1>
            <div className={style.employees_container}>
                {empleados.map((empl) => (
                    <Employees key={empl.id} {...empl} />
                ))}
            </div>
        </>
    );
}*/