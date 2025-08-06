import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router' // Add this import
import './index.css'
import App from './App.tsx'
import APIList from './components/APIList.tsx'
import ImagePage from './components/ImagePage.tsx'
import { HeroUIProvider } from "@heroui/react";
import { registerSW } from 'virtual:pwa-register';

registerSW();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HeroUIProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/api" element={<APIList />} />
          <Route path="/image" element={<ImagePage />} />
        </Routes>
      </BrowserRouter>
    </HeroUIProvider>
  </StrictMode>,
)