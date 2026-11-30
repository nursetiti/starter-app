import { NavLink } from "react-router"
import '../components/Navbar.css'
function Navbar(){
    return(
        <nav>
            <NavLink to='/'>Tasks</NavLink>
            <NavLink to='settings'>Details and Settings</NavLink>
        </nav>
    )
}
export default Navbar