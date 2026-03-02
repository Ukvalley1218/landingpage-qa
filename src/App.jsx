
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Consultation from './page/Consultation'
import PrivacyPolicy from './page/PrivacyPolicy'
import TermsAndConditions from './page/TermsAndConditions'
import ReturnPolicy from './page/ReturnPolicy'
import CheckoutPage from './page/CheckoutUpselNew'
import CookiePolicy from './page/CookiePolicy'
import PaymentPolicy from './page/PaymentPolicy'
import ShippingPolicy from './page/ShippingPolicy'
import SuccessPage from './page/SuccessNew'

function App() {


  return (
    <>
      <Routes>
        <Route path='/qa/' element={<Consultation/>}/>
        <Route path='/qa/checkout' element={<CheckoutPage/>}/>
        <Route path='/qa/privacy-policy' element={<PrivacyPolicy/>}/>
        <Route path='/qa/terms' element={<TermsAndConditions/>}/>
        <Route path='/qa/return-policy' element={<ReturnPolicy/>}/>
        <Route path='/qa/shipping-policy' element={<ShippingPolicy/>}/>
        <Route path='/qa/cookie-policy' element={<CookiePolicy/>}/>
        <Route path='/qa/payment-policy' element={<PaymentPolicy/>}/>
        <Route path='/qa/success' element={<SuccessPage/>}/>
        
      </Routes>
    </>
  )
}

export default App
