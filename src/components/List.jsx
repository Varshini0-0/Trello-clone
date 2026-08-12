import { useState } from 'react'
import { Draggable, Droppable } from '@hello-pangea/dnd'
import Card from './Card'

export default function List({ list, cards, onAddCard, onDeleteCard, onDeleteList, onEditList, index }) {
  const [title, setTitle] = useState('')
  const [isEditing, setIsEditing] = useState(false)
  const [editTitle, setEditTitle] = useState(list.title)

  const submit = (e) => {
    e.preventDefault()
    if (!title.trim()) return
    onAddCard(list.id, title)
    setTitle('')
  }

  const handleEditSubmit = (e) => {
    e.preventDefault()
    if (!editTitle.trim()) return
    onEditList(list.id, editTitle)
    setIsEditing(false)
  }

  return (
    <Draggable draggableId={`list-${list.id}`} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          className={`bg-gray-100 rounded p-3 w-72 flex-shrink-0 ${snapshot.isDragging ? 'ring-2 ring-blue-400' : ''}`}
        >
          <div className="flex justify-between items-center mb-2" {...provided.dragHandleProps}>
            {isEditing ? (
              <form onSubmit={handleEditSubmit} className="flex gap-1 flex-1">
                <input
                  autoFocus
                  value={editTitle} onChange={(e) => setEditTitle(e.target.value)}
                  className="border rounded px-2 py-1 text-sm flex-1"
                />
                <button type="submit" className="bg-blue-500 text-white px-2 py-1 rounded text-sm">✓</button>
              </form>
            ) : (
              <>
                <h3 className="font-semibold cursor-move" onClick={() => setIsEditing(true)}>{list.title}</h3>
                <div className="flex gap-1">
                  <button onClick={() => setIsEditing(true)} className="text-blue-400 text-sm">✎</button>
                  <button onClick={() => onDeleteList(list.id)} className="text-red-400 text-sm">✕</button>
                </div>
              </>
            )}
          </div>

          <Droppable droppableId={list.id}>
            {(provided) => (
              <div ref={provided.innerRef} {...provided.droppableProps} className="min-h-[20px]">
                {cards.map((c, i) => (
                  <Card key={c.id} card={c} index={i} onDelete={onDeleteCard} />
                ))}
                {provided.placeholder}
              </div>
            )}
          </Droppable>

          <form onSubmit={submit} className="mt-2">
            <input
              value={title} onChange={(e) => setTitle(e.target.value)}
              placeholder="+ Add card" className="w-full text-sm border rounded px-2 py-1"
            />
          </form>
        </div>
      )}
    </Draggable>
  )
}
