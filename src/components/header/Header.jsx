import s from '../header/Header.module.css'
import logo from '../../../public/logo.png'
import { NavLink } from 'react-router'

export default function Header() {
    return (
        <header className={s.header}>
            <div className="container">
                <div className={s.header_inner}>
                    <nav className={s.nav}>
                        <img src={logo} alt="" />
                        <NavLink to="/" className={s.nav_item}>Главная </NavLink>
                         <NavLink to="/catalog" className={s.nav_item}>Каталог</NavLink>
                        <a href="#" className={s.nav_item}>Корзина</a>
                    </nav>
                </div>
            </div>
        </header>
    )
}