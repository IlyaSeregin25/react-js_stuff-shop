import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './features/store';
import './styles/normolize.css';
import './styles/variables.css';
import './styles/index.css';
import App from './components/App/App';
import ErrorPage404 from './components/ErrorPage/ErrorPage404';
import MainContent from './components/MainContent/MainContent';
import MainContentSorted from './components/MainContent/MainContentSorted';
import ProductPage from './components/Products/ProductPage';
import ProfilePage from './components/Profile/ProfilePage';
import { ROUTES } from './utils/routes';

const router = createBrowserRouter([
  {
    path: ROUTES.HOME,
    element: <App />,
    errorElement: <ErrorPage404 />,
    children: [
      {
        index: true,
        element: <MainContent />,
      },
      {
        path: `${ROUTES.SORT_BY_CATEGORIES}/:sortByCategoriesID`,
        element: <MainContentSorted />,
      },
    ],
  },
  {
    path: `${ROUTES.PRODUCT_PAGE}/:productId`,
    element: <ProductPage />,
  },
  {
    path: `${ROUTES.PROFILE_PAGE}`,
    element: <ProfilePage />,
  },
]);

const container = document.getElementById('root');

if (container) {
  const root = createRoot(container);

  root.render(
    <StrictMode>
      <Provider store={store}>
        <RouterProvider router={router} />
      </Provider>
    </StrictMode>,
  );
} else {
  throw new Error(
    "Root element with ID 'root' was not found in the document. Ensure there is a corresponding HTML element with the ID 'root' in your HTML file.",
  );
}
