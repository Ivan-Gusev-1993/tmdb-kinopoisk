import { createBrowserRouter, Navigate, type RouteObject } from "react-router-dom"
import { Main } from "../pages/Main"
import { CategoryMovies } from "../pages/CategoryMovies"
import { FilteredMovies } from "../pages/FilteredMovies"
import { Search } from "../pages/Search"
import { App } from "../App.tsx"
import { Favorites } from "../pages/Favorites"

const PATH = {
  Main: "/main",
  Category_Movies: "/categoryMovies",
  Filtered_Movies: "/filteredMovies",
  Search: "/search",
  Favorites: "/favorites",
} as const

const publicRoutes: RouteObject[] = [
  {
    path: PATH.Main,
    element: <Main />,
  },
  {
    path: PATH.Category_Movies,
    element: <CategoryMovies />,
  },
  {
    path: PATH.Filtered_Movies,
    element: <FilteredMovies />,
  },
  {
    path: PATH.Search,
    element: <Search />,
  },
  {
    path: PATH.Favorites,
    element: <Favorites />,
  },
]

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <Navigate to={PATH.Main} />,
    children: publicRoutes,
  },
])
