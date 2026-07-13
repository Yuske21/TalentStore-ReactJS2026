import style from "./Employees.module.css"

function Employees(empl) {
    return (
        <>
            <div className={style.employee_card}>
                <img src={empl.fotoURL} alt={empl.nombre} />
                <h3>{empl.nombre}</h3>
                <p>{empl.email}</p>
                <p>{empl.linkedinURL}</p>
                <p>{empl.rol}</p>
            </div>
        </>
    )
}

export default Employees