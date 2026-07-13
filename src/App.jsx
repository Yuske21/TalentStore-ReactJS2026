import Layout from './components/layout/Layout'
import { GetProductsList } from './components/products/GetProductsList'
import { GetEmployeesList } from './components/employees/GetEmployeesList'
import ProductsDetail from './components/products/ProductsDetail'
import { Routes, Route } from 'react-router-dom'
import Inicio from './components/inicio/Inicio'
import Cart from './components/cart/Cart'
import NationalProducts from './components/products/nationalProducts/NationalProducts'
import NationalProductsDetail from './components/products/nationalProductsDetail/NationalProductsDetail'
import ProductManagement from './components/productManagement/ProductManagement'
import CouponManagement from './components/couponManagement/CouponManagement'
import Login from './components/login/login'
import SignUp from './components/signUp/SignUp'
import ProtectedRoute from './components/protectedRoute/protectedRoute'
import ScrollToTop from './components/scrollToTop/ScrollToTop'
import './App.css'
/*import Prueba from './components/prueba/Prueba'*/

function App() {

	return (
		<>

			<ScrollToTop />

			<Routes>
				<Route element={<Layout />}>
					<Route path="/" element={<Inicio />} />
					<Route path="/productosListado" element={<GetProductsList Mensaje="Lista Total Productos" />} />
					<Route path="/productosDetalle/:id" element={<ProductsDetail Mensaje="Detalle del Producto" />} />					
					<Route path="/productosNacionales" element={<NationalProducts Mensaje="Productos Nacionales" />} />
					<Route path="/productosNacionalesDetalle/:id" element={<NationalProductsDetail Mensaje="Detalle Productos Nacionales" />} />
					<Route path="/carrito" element={<Cart />} />
					<Route path="/login" element={<Login />} />
					<Route path='/registro' element={<SignUp />} />
					<Route
						path="/gestionCupones"
						element={
							<ProtectedRoute rolesPermitidos={['admin']}>
								<CouponManagement Mensaje="Gestionar Cupon" />
							</ProtectedRoute>
						}
					/>
					<Route
						path="/gestionProducto"
						element={
							<ProtectedRoute rolesPermitidos={['admin']}>
								<ProductManagement Mensaje="Gestionar Producto" />
							</ProtectedRoute>
						}
					/>
				</Route>
				{/*<Route path="/prueba" element={<Prueba Mensaje="Prueba " />} />*/}			
			</Routes >
		</>
	);
}

export default App;
