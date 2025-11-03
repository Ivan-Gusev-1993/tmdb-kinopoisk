import s from "./Footer.module.css"

export const Footer = () => {
  return (
    <footer className={s.footer}>
      <div className={s.container}>
        <p className={s.text}>© 2025 Demo Data courtesy of The Movie Database</p>

        <p className={s.text}>
          Powered by{" "}
          <a href="https://www.themoviedb.org" target="_blank" rel="noopener noreferrer" className={s.link}>
            TMDB
          </a>
        </p>
      </div>
    </footer>
  )
}
