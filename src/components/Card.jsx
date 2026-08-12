import { Draggable } from '@hello-pangea/dnd'

export default function Card({ card, index, onDelete }) {
  return (
    <Draggable draggableId={card.id} index={index}>
      {(provided) => (
        <div
          ref={provided.innerRef} {...provided.draggableProps} {...provided.dragHandleProps}
          className="bg-white rounded shadow p-2 mb-2 text-sm flex justify-between items-start"
        >
          <span>{card.title}</span>
          <button onClick={() => onDelete(card.id)} className="text-red-400 ml-2">✕</button>
        </div>
      )}
    </Draggable>
  )
}
