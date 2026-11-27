import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { render, renderHook, act, cleanup } from '@testing-library/react'

vi.mock('./services/anecdotes', () => ({
  default: {
    getAll: vi.fn(),
    createNew: vi.fn(),
    update: vi.fn(),
    remove: vi.fn(),
  },
}))

import anecdoteService from './services/anecdotes'
import useAnecdoteStore, { useAnecdotes, useAnecdoteActions } from './store'
import AnecdoteList from './components/AnecdoteList'

const mockAnecdotes = [
  { id: '1', content: 'Least voted anecdote', votes: 1 },
  { id: '2', content: 'Most voted anecdote', votes: 7 },
  { id: '3', content: 'Middle voted anecdote', votes: 3 },
]

beforeEach(() => {
  useAnecdoteStore.setState({ anecdotes: [], filter: '' })
  vi.clearAllMocks()
})

afterEach(() => {
  cleanup()
})

describe('anecdote store and components', () => {
  it('initializes state with anecdotes returned by the backend', async () => {
    anecdoteService.getAll.mockResolvedValue(mockAnecdotes)

    const { result: actions } = renderHook(() => useAnecdoteActions())
    await act(async () => {
      await actions.current.initialize()
    })

    expect(useAnecdoteStore.getState().anecdotes).toEqual(mockAnecdotes)
  })

  it('provides anecdotes sorted descending by votes to AnecdoteList', async () => {
    anecdoteService.getAll.mockResolvedValue(mockAnecdotes)

    const { result: actions } = renderHook(() => useAnecdoteActions())
    await act(async () => {
      await actions.current.initialize()
    })

    const { result: anecdotes } = renderHook(() => useAnecdotes())
    expect(anecdotes.current.map((a) => a.votes)).toEqual([7, 3, 1])

    const view = render(<AnecdoteList />)
    const text = view.container.textContent
    expect(text.indexOf('Most voted anecdote')).toBeLessThan(
      text.indexOf('Middle voted anecdote')
    )
    expect(text.indexOf('Middle voted anecdote')).toBeLessThan(
      text.indexOf('Least voted anecdote')
    )
  })

  it('provides a properly filtered list of anecdotes to AnecdoteList', async () => {
    anecdoteService.getAll.mockResolvedValue(mockAnecdotes)

    const { result: actions } = renderHook(() => useAnecdoteActions())
    await act(async () => {
      await actions.current.initialize()
      actions.current.setFilter('Middle')
    })

    const { result: anecdotes } = renderHook(() => useAnecdotes())
    expect(anecdotes.current).toEqual([mockAnecdotes[2]])

    const view = render(<AnecdoteList />)
    expect(view.container.textContent).toContain('Middle voted anecdote')
    expect(view.container.textContent).not.toContain('Most voted anecdote')
    expect(view.container.textContent).not.toContain('Least voted anecdote')
  })

  it('increases the number of votes for an anecdote when voting', async () => {
    anecdoteService.getAll.mockResolvedValue(mockAnecdotes)
    anecdoteService.update.mockImplementation(async (_id, updated) => updated)

    const { result: actions } = renderHook(() => useAnecdoteActions())
    await act(async () => {
      await actions.current.initialize()
    })

    await act(async () => {
      await actions.current.vote('1')
    })

    const updated = useAnecdoteStore.getState().anecdotes.find((a) => a.id === '1')
    expect(updated.votes).toBe(2)
  })
})
