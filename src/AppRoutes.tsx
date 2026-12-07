import { Routes, Route } from 'react-router'
import { MainLayout } from './layouts/MainLayout.tsx'
import { Home } from './pages/Home.tsx'
import { Dogs } from './pages/Dogs.tsx'
import { DogDetails } from './pages/DogDetails.tsx'

export const AppRoutes = () => {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="dogs" element={<Dogs />} />
        <Route path="dogs/:id" element={<DogDetails />} />
        <Route path="*" element={<h1>Nie znaleziono strony</h1>} />
      </Route>
    </Routes>
  )
}
