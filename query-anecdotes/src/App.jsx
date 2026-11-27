import { useState, useRef } from 'react'
import AnecdoteForm from './components/AnecdoteForm'
import Notification from './components/Notification'
import NotificationContext from './NotificationContext'
import { useAnecdotes } from './hooks/useAnecdotes'

const AnecdoteContent = () => {
  const { anecdotes, isPending, isError, voteAnecdote } = useAnecdotes()

  if (isPending) {
    return <div>loading data...</div>
  }

  if (isError) {
    return <div>anecdote service not available due to problems in server</div>
  }

  return (
    <div>
      <h3>Anecdote app</h3>

      <Notification />
      <AnecdoteForm />

      {anecdotes.map((anecdote) => (
        <div key={anecdote.id}>
          <div>{anecdote.content}</div>
          <div>
            has {anecdote.votes}
            <button onClick={() => voteAnecdote(anecdote)}>vote</button>
          </div>
        </div>
      ))}
    </div>
  )
}

const App = () => {
  const [notification, setNotification] = useState('')
  const timeoutRef = useRef(null)

  const showNotification = (message) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }
    setNotification(message)
    timeoutRef.current = setTimeout(() => {
      setNotification('')
      timeoutRef.current = null
    }, 5000)
  }

  return (
    <NotificationContext.Provider value={{ notification, showNotification }}>
      <AnecdoteContent />
    </NotificationContext.Provider>
  )
}

export default App
