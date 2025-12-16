import './App.css'
import { Outlet } from 'react-router'
import { useState } from 'react'
import Header from './assets/components/Header'
import Footer from './assets/components/Footer'
import AppRoutes from './routes/AppRoutes'


const App = () => {
  const rol = 'user'
  
  return (
    <>
      <Header />
      <main>

        <AppRoutes />
        <Outlet />
      </main>
      <Footer />
    </>
  )
}

export default App

