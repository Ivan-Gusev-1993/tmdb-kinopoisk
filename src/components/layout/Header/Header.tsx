import s from "./Header.module.css"
import tmdb_logo from "../../../assets/tmdb_logo.svg"
import { Main } from "../../../pages/Main"
import { CategoryMovies } from "../../../pages/CategoryMovies"
import { FilteredMovies } from "../../../pages/FilteredMovies"
import { Search } from "../../../pages/Search"
import { Favorites } from "../../../pages/Favorites"

export const Header = () => {
  return (
    <header className={s.header}>
      <img className={s.img} src={tmdb_logo} alt="TMDB Logo" />

      <span className={s.title}>
        <Main />
      </span>

      <span className={s.title}>
        <CategoryMovies />
      </span>

      <span className={s.title}>
        <FilteredMovies />
      </span>

      <span className={s.title}>
        <Search />
      </span>

      <span className={s.title}>
        <Favorites />
      </span>
    </header>
  )
}
