import { Products } from "./Products"
import style from "./ProductsList.module.css"

export function ProductsList({ productos, Mensaje }) {

    return (
        <>
            <div className={style.title_container}>
                <h1>{Mensaje}</h1>
            </div>
            <div className={style.principal_container}>
                {productos.map(prod => (
                    <Products key={prod.id} {...prod} />
                ))}
            </div>
        </>
    )
}