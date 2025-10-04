import { useRoutes } from 'react-router-dom'
import Home from '../components/pages/home/Home'
import Backoffice from '../components/pages/backoffice/Backoffice';
import Personalet from '../components/pages/personalet/Personalet';
import DishDetail from '../components/pages/details/Details';
import Kontakt from '../components/pages/kontakt/Kontakt';
import Kurv from '../components/pages/kurv/Kurv';

const Routes = () => {

    return useRoutes([
      { path: "/", element: <Home /> },
      { path: "/personalet", element: <Personalet /> },
      { path: "/dish/:id", element: <DishDetail /> },
      { path: "/kontakt", element: <Kontakt /> },
      { path: "/kurv", element: <Kurv /> },
      {path: "/backoffice", element: <Backoffice/>}
    ]);
}

export default Routes;