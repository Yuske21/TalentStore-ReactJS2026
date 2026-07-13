// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore' /** permitirá obtener la base de datos de firestor */
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyA4M-Awpge0ay5AaUl0mf5nJxQV-mdkZ4A",
    authDomain: "mi-ecommerce-react-c84ed.firebaseapp.com",
    projectId: "mi-ecommerce-react-c84ed",
    storageBucket: "mi-ecommerce-react-c84ed.firebasestorage.app",
    messagingSenderId: "532392525503",
    appId: "1:532392525503:web:e4607f9a68eb558d07900a"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

/** representaremos a nuestra base de datos en una constante, y como
queremos usar esta bd desde otros archivos, vamos a exportarla. */
export const db = getFirestore(app)