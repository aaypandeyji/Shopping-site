// App.tsx
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./App.css";
import Layout from "./Components/layout";
import Luxury from "./Components/luxury/luxury";
import Suit from "./Components/suit/suit";
import Tshirt from "./Components/tshirt/tshirt";

function App() {

  const router = createBrowserRouter([
    {
      path: "/",
      element: (
        <Layout /> // pass to Navbar
      ),
      children: [
        {
          index: true,
          element: (
            <Tshirt />
          ),
        },
        {
          path: "suit",
          element: <Suit />,
        },
        {
          path: "luxury",
          element: <Luxury />,
        },
      ],
    },
    { path: "*", element: <>404 Page Not Found</> },
  ]);

  return <RouterProvider router={router} />;
}

export default App;
