import CatalogPage from "./pages/CatalogPage"
import { Toaster } from "react-hot-toast"

function App() {

  return (
    <>
    <CatalogPage />
    <Toaster
    position="top-right"
    reverseOrder={false}
    />
    </>
  )

}

export default App
