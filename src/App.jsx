import { useEffect, useState } from 'react'
import { supabase } from './lib/supabaseClient'
import Auth from './components/Auth'
import BoardList from './components/BoardList'
import Board from './components/Board'

export default function App() {
  const [session, setSession] = useState(null)
  const [activeBoard, setActiveBoard] = useState(null)
  const [guestMode, setGuestMode] = useState(false)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session))
    const { data: listener } = supabase.auth.onAuthStateChange((_e, session) => setSession(session))
    return () => listener.subscription.unsubscribe()
  }, [])

  if (!session && !guestMode) {
    return <Auth onGuestLogin={() => setGuestMode(true)} />
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {activeBoard ? (
        <Board board={activeBoard} onBack={() => setActiveBoard(null)} />
      ) : (
        <BoardList session={session} onOpenBoard={setActiveBoard} />
      )}
    </div>
  )
}
