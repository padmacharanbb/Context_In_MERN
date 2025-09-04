
import './App.css';
import Login from './components/Login';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import ThemeProvider from './context/ThemeContext';

function App() {
  return (
    <div>
      <ThemeProvider>
         <AuthProvider>
          <CartProvider>
            <Login/>
          </CartProvider>
      </AuthProvider>
      </ThemeProvider>
     
    </div>
  );
}

export default App;
