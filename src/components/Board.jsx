import { useEffect, useState } from 'react'
import { DragDropContext, Droppable } from '@hello-pangea/dnd'
import { supabase } from '../lib/supabaseClient'
import List from './List'

export default function Board({ board, onBack }) {
  const [lists, setLists] = useState([])
  const [cards, setCards] = useState([])
  const [newListTitle, setNewListTitle] = useState('')
  const [search, setSearch] = useState('')
  const [listSearch, setListSearch] = useState('')
  const [isGuest, setIsGuest] = useState(!board.user_id)

  useEffect(() => { fetchAll() }, [])

  const fetchAll = async () => {
    if (isGuest) {
      const key = `board_${board.id}`
      const saved = localStorage.getItem(key)
      if (saved) {
        const { lists: savedLists, cards: savedCards } = JSON.parse(saved)
        setLists(savedLists || [])
        setCards(savedCards || [])
      }
      return
    }
    
    const { data: listData } = await supabase.from('lists').select('*').eq('board_id', board.id).order('position')
    const { data: cardData } = await supabase.from('cards').select('*').in(
      'list_id', (listData || []).map((l) => l.id)
    ).order('position')
    setLists(listData || [])
    setCards(cardData || [])
  }

  const saveGuestData = (newLists, newCards) => {
    const key = `board_${board.id}`
    localStorage.setItem(key, JSON.stringify({ lists: newLists, cards: newCards }))
  }

  const addList = async (e) => {
    e.preventDefault()
    if (!newListTitle.trim()) return
    
    if (isGuest) {
      const newList = { id: Date.now().toString(), board_id: board.id, title: newListTitle, position: lists.length }
      const updated = [...lists, newList]
      setLists(updated)
      saveGuestData(updated, cards)
      setNewListTitle('')
      return
    }
    
    await supabase.from('lists').insert({ board_id: board.id, title: newListTitle, position: lists.length })
    setNewListTitle('')
    fetchAll()
  }

  const deleteList = async (id) => {
    if (isGuest) {
      const updated = lists.filter(l => l.id !== id)
      const updatedCards = cards.filter(c => c.list_id !== id)
      setLists(updated)
      setCards(updatedCards)
      saveGuestData(updated, updatedCards)
      return
    }
    
    await supabase.from('lists').delete().eq('id', id)
    fetchAll()
  }

  const addCard = async (listId, title) => {
    const count = cards.filter((c) => c.list_id === listId).length
    
    if (isGuest) {
      const newCard = { id: Date.now().toString(), list_id: listId, title, position: count }
      const updated = [...cards, newCard]
      setCards(updated)
      saveGuestData(lists, updated)
      return
    }
    
    await supabase.from('cards').insert({ list_id: listId, title, position: count })
    fetchAll()
  }

  const deleteCard = async (id) => {
    if (isGuest) {
      const updated = cards.filter(c => c.id !== id)
      setCards(updated)
      saveGuestData(lists, updated)
      return
    }
    
    await supabase.from('cards').delete().eq('id', id)
    fetchAll()
  }

  const editList = async (id, newTitle) => {
    if (isGuest) {
      const updated = lists.map(l => l.id === id ? { ...l, title: newTitle } : l)
      setLists(updated)
      saveGuestData(updated, cards)
      return
    }
    
    await supabase.from('lists').update({ title: newTitle }).eq('id', id)
    fetchAll()
  }

  const onDragEnd = async (result) => {
    const { source, destination, draggableId, type } = result
    if (!destination) return
    if (source.droppableId === destination.droppableId && source.index === destination.index) return

    // Handle list drag
    if (type === 'LIST') {
      if (isGuest) {
        const newLists = Array.from(lists)
        const [movedList] = newLists.splice(source.index, 1)
        newLists.splice(destination.index, 0, movedList)
        setLists(newLists)
        saveGuestData(newLists, cards)
        return
      }
      
      const newLists = Array.from(lists)
      const [movedList] = newLists.splice(source.index, 1)
      newLists.splice(destination.index, 0, movedList)
      setLists(newLists)
      
      // Update positions in DB
      newLists.forEach(async (list, idx) => {
        await supabase.from('lists').update({ position: idx }).eq('id', list.id)
      })
      return
    }

    // Handle card drag
    const updated = cards.map((c) => (c.id === draggableId ? { ...c, list_id: destination.droppableId } : c))
    setCards(updated)
    
    if (isGuest) {
      saveGuestData(lists, updated)
      return
    }
    
    await supabase.from('cards').update({
      list_id: destination.droppableId,
      position: destination.index,
    }).eq('id', draggableId)
  }

  const filteredCards = (listId) =>
    cards.filter((c) => c.list_id === listId && c.title.toLowerCase().includes(search.toLowerCase()))

  const filteredLists = lists.filter(l => l.title.toLowerCase().includes(listSearch.toLowerCase()))

  return (
    <div className="p-4">
      <div className="flex flex-wrap justify-between items-center gap-2 mb-4">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="text-blue-600">← Boards</button>
          <h1 className="text-xl font-bold">{board.title}</h1>
        </div>
        <div className="flex gap-2">
          <input
            value={search} onChange={(e) => setSearch(e.target.value)}
            placeholder="Search cards..." className="border rounded px-3 py-1 text-sm"
          />
          <input
            value={listSearch} onChange={(e) => setListSearch(e.target.value)}
            placeholder="Search lists..." className="border rounded px-3 py-1 text-sm"
          />
        </div>
      </div>

      <DragDropContext onDragEnd={onDragEnd}>
        <Droppable droppableId="all-lists" direction="horizontal" type="LIST">
          {(provided) => (
            <div ref={provided.innerRef} {...provided.droppableProps} className="flex gap-4 overflow-x-auto pb-4">
              {filteredLists.map((list, index) => (
                <List
                  key={list.id} 
                  list={list} 
                  cards={filteredCards(list.id)}
                  index={index}
                  onAddCard={addCard} 
                  onDeleteCard={deleteCard} 
                  onDeleteList={deleteList}
                  onEditList={editList}
                />
              ))}
              {provided.placeholder}

              <form onSubmit={addList} className="flex-shrink-0">
                <input
                  value={newListTitle} onChange={(e) => setNewListTitle(e.target.value)}
                  placeholder="+ Add list" className="border rounded px-3 py-2 w-64"
                />
              </form>
            </div>
          )}
        </Droppable>
      </DragDropContext>
    </div>
  )
}
