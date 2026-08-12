import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'

export default function BoardList({ session, onOpenBoard }) {
  const [boards, setBoards] = useState([])
  const [title, setTitle] = useState('')
  const [isGuest, setIsGuest] = useState(!session)

  useEffect(() => { fetchBoards() }, [])

  const fetchBoards = async () => {
    if (isGuest) {
      const saved = localStorage.getItem('guestBoards')
      setBoards(saved ? JSON.parse(saved) : [])
      return
    }
    const { data } = await supabase.from('boards').select('*').order('created_at')
    setBoards(data || [])
  }

  const createBoard = async (e) => {
    e.preventDefault()
    if (!title.trim()) return
    
    if (isGuest) {
      const newBoard = { id: Date.now().toString(), title, created_at: new Date() }
      const updated = [...boards, newBoard]
      setBoards(updated)
      localStorage.setItem('guestBoards', JSON.stringify(updated))
      setTitle('')
      return
    }
    
    const { error } = await supabase.from('boards').insert({ title, user_id: session.user.id })
    if (!error) { setTitle(''); fetchBoards() }
  }

  const deleteBoard = async (id) => {
    if (isGuest) {
      const updated = boards.filter(b => b.id !== id)
      setBoards(updated)
      localStorage.setItem('guestBoards', JSON.stringify(updated))
      return
    }
    await supabase.from('boards').delete().eq('id', id)
    fetchBoards()
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">My Boards</h1>
        <button onClick={() => supabase.auth.signOut()} className="text-sm text-red-500">Sign out</button>
      </div>

      <form onSubmit={createBoard} className="flex gap-2 mb-6">
        <input
          value={title} onChange={(e) => setTitle(e.target.value)}
          placeholder="New board title" className="border rounded px-3 py-2 flex-1"
        />
        <button className="bg-blue-600 text-white px-4 py-2 rounded">Create</button>
      </form>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {boards.map((b) => (
          <div key={b.id} className="bg-white shadow rounded p-4 flex justify-between items-center">
            <button onClick={() => onOpenBoard(b)} className="font-medium text-left flex-1">{b.title}</button>
            <button onClick={() => deleteBoard(b.id)} className="text-red-400 text-sm ml-2">✕</button>
          </div>
        ))}
      </div>
    </div>
  )
}
