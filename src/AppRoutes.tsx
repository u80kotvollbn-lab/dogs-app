import { Routes, Route } from 'react-router'
import { MainLayout } from './layouts/MainLayout.tsx'
import { Home } from './pages/Home.tsx'
import { Dogs } from './pages/Dogs.tsx'

export const AppRoutes = () => {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="dogs" element={<Dogs />} />
        <Route path="*" element={<h1>Nie znaleziono strony</h1>} />
      </Route>
    </Routes>
  )
}
