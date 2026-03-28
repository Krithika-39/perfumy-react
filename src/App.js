import Navbar from "./components/Navbar"
import Products from "./components/Products"
import Search from "./components/Search"
import About from "./components/About"
import Footer from "./components/Footer"
function App(){
    return(<>
            <Navbar></Navbar>
            <Search></Search>
            <Products></Products>
            <About></About>
            <Footer></Footer>
        </>)
}
export default App