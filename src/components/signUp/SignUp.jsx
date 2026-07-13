import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAuth, createUserWithEmailAndPassword } from 'firebase/auth';
import style from "./SignUp.module.css"

const SignUp = () => {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null);
    const navigate = useNavigate();
    const auth = getAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null); // Reseteamos cualquier error previo

        try {
            // Intentamos crear el nuevo usuario en Firebase
            await createUserWithEmailAndPassword(auth, email, password);
            // Si la creación es exitosa, lo redirigimos al inicio
            // Firebase ya gestiona el estado de sesión automáticamente
            navigate('/');
        } catch (error) {
            // Aquí es donde manejamos el caso específico que nos interesa
            if (error.code === 'auth/email-already-in-use') {
                // Usamos window.confirm para hacer la pregunta al usuario
                const quiereLoguearse = window.confirm(
                    'Este correo electrónico ya está registrado. ¿Desea intentar iniciar sesión ? '
                );
                if (quiereLoguearse) {
                    // Si el usuario confirma, lo redirigimos a la página de
                    login
                    navigate('/login');
                } else {
                    // Si el usuario cancela, lo redirigimos a la página de
                    inicio
                    navigate('/');
                }
            } else {
                // Para cualquier otro error (contraseña débil, email inválido, etc.),
                // mostramos un mensaje genérico.
                setError('Ocurrió un error al registrar el usuario. Verifique los datos e intente nuevamente.');
                console.error("Error en el registro:", error.message);
            }
        }
    };

    return (
        <div className={style.principalContainer}>
            <div className={style.formContainer}>
                <h2>Crear una nueva cuenta</h2>
                <form onSubmit={handleSubmit} className={style.form}>
                    <div className="form-group">
                        <label>Correo Electrónico</label>
                        <input
                            type="email"
                            value={email}
                            placeholder="tunombre@gmail.com"
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Contraseña</label>
                        <input
                            type="password"
                            value={password}
                            placeholder="Mínimo 6 caracteres"
                            onChange={(e) => setPassword(e.target.value)}
                            required                            
                        />
                    </div>
                    {error && <p className="error-message">{error}</p>}
                    <button type="submit">Registrarse</button>
                </form>
            </div>
        </div>
    );
};

export default SignUp;