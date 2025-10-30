import s from "./Header.module.css"

export const Header = () => {
  return (
    <header className={s.header}>
      <h1 className={s.title}>Main </h1>
      <h1 className={s.title}>Category Movies </h1>
      <h1 className={s.title}>Filtered Movies </h1>
      <h1 className={s.title}>Favorites</h1>
    </header>
  )
}
