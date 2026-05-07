import React from 'react'
import { AppProvider, useApp } from './context/AppContext.jsx'
import Header from './components/Header.jsx'
import BottomNav from './components/BottomNav.jsx'
import Home from './pages/Home.jsx'
import Workout from './pages/Workout.jsx'
import Diet from './pages/Diet.jsx'
import Track from './pages/Track.jsx'
import Profile from './pages/Profile.jsx'

const Screen = () => {
  const { activeScreen } = useApp()
  switch (activeScreen) {
    case 'workout':
      return <Workout />
    case 'diet':
      return <Diet />
    case 'track':
      return <Track />
    case 'profile':
      return <Profile />
    case 'home':
    default:
      return <Home />
  }
}

const App = () => (
  <AppProvider>
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Screen />
      </main>
      <BottomNav />
    </div>
  </AppProvider>
)

export default App
