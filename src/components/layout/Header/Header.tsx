import s from "./Header.module.css"
import tmdb_logo from "../../../assets/tmdb_logo.svg"
import { NavLink, type NavLinkRenderProps } from "react-router-dom"

export const Header = () => {
  const getLinkClass = ({ isActive }: NavLinkRenderProps) => (isActive ? `${s.link} ${s.active}` : s.link)
  return (
    <header className={s.header}>
      <img className={s.img} src={tmdb_logo} alt="TMDB Logo" />
      <nav>
        <NavLink className={getLinkClass} to="/main">
          Main
        </NavLink>
        <NavLink className={getLinkClass} to="/categoryMovies">
          Category Movies
        </NavLink>
        <NavLink className={getLinkClass} to="/filteredMovies">
          Filtered Movies
        </NavLink>
        <NavLink className={getLinkClass} to="/search">
          Search
        </NavLink>
        <NavLink className={getLinkClass} to="/favorites">
          Favorites
        </NavLink>
      </nav>
    </header>
  )
}
