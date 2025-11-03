import { Footer } from "./components/layout/Footer"
import { Header } from "./components/layout/Header"
import s from "./App.module.css"
import { Outlet } from "react-router-dom"

export const App = () => {
  return (
    <div className={s.app}>
      <Header />
      <Outlet />
      <Footer />
    </div>
  )
}
