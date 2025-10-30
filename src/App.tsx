import { Footer } from "./components/layout/Footer"
import { Header } from "./components/layout/Header"
import s from "./App.module.css"

export const App = () => {
  return (
    <div className={s.app}>
      <Header />
      <Footer />
    </div>
  )
}
