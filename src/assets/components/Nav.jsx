import { Link } from 'react-router'

const Nav = () => {

    return (
        <>
            <nav>
                <ul>
                    <li> <Link to='/login'> Login </Link></li>
                    <li><Link to='/signup'> Registro</Link></li>
                    <li><Link to='/admin/dashboard'> Admin Dashboard</Link></li >
                    <li><Link to='/user/dashboard'> User Dashboard </Link> </li >
                </ul>
            </nav >

        </>
    )
}

export default Nav
