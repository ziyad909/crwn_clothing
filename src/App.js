import {Routes,Route} from 'react-router-dom';
import Navigation from './routes/navigation/navbar'
import Home from './routes/home/home';
import Authentication from './routes/authentication/authentication'
import Shop from './routes/shop/shop';




const App = () => {
return (
      <Routes>
         <Route path="/" element={<Navigation/>}>
          <Route index element={<Home/>}></Route>
          <Route path="shop" element={<Shop/>}></Route>
          <Route path="auth" element={<Authentication/>}></Route>
         </Route>
      </Routes>
  );
}

export default App;



