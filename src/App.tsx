import ProductCard from "./components/ProductCard"
import { Toaster } from "react-hot-toast"

function App() {

  return (
    <>
    <ProductCard/>
    <Toaster
    position="top-right"
    reverseOrder={false}
    />
    </>
  )

}

export default App
