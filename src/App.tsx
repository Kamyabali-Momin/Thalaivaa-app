import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { CartProvider } from './context/CartContext';
import { FilterProvider } from './context/FilterContext';
import { LocationProvider } from './context/LocationContext';
import { MobileFrame } from './components/layout/MobileFrame';
import { HomeScreen } from './screens/HomeScreen';
import { SearchScreen } from './screens/SearchScreen';
import { RestaurantScreen } from './screens/RestaurantScreen';
import { CartScreen } from './screens/CartScreen';
import { PaymentScreen } from './screens/PaymentScreen';
import { OrderSuccessScreen } from './screens/OrderSuccessScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { LoginScreen } from './screens/LoginScreen';
import { OtpScreen } from './screens/OtpScreen';
import { DiningScreen } from './screens/DiningScreen';

function AppRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<HomeScreen />} />
        <Route path="/search" element={<SearchScreen />} />
        <Route path="/restaurant/:id" element={<RestaurantScreen />} />
        <Route path="/cart" element={<CartScreen />} />
        <Route path="/payment" element={<PaymentScreen />} />
        <Route path="/order-success" element={<OrderSuccessScreen />} />
        <Route path="/profile" element={<ProfileScreen />} />
        <Route path="/login" element={<LoginScreen />} />
        <Route path="/otp" element={<OtpScreen />} />
        <Route path="/dining" element={<DiningScreen />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <LocationProvider>
          <FilterProvider>
            <CartProvider>
              <MobileFrame>
                <AppRoutes />
              </MobileFrame>
            </CartProvider>
          </FilterProvider>
        </LocationProvider>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
