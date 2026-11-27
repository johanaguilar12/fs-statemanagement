import { describe, it, expect, beforeEach, vi } from 'vitest'
import { renderHook, act } from '@testing-library/react'

vi.mock('./services/anecdotes', () => ({
  default: {
    getAll: vi.fn(),
    createNew: vi.fn(),
    update: vi.fn(),
    remove: vi.fn(),
  },
}))

import anecdoteService from './services/anecdotes'
import useAnecdoteStore, { useAnecdoteActions } from './store'

const mockAnecdotes = [
  { id: '1', content: 'Least voted anecdote', votes: 1 },
  { id: '2', content: 'Most voted anecdote', votes: 7 },
  { id: '3', content: 'Middle voted anecdote', votes: 3 },
]

beforeEach(() => {
  useAnecdoteStore.setState({ anecdotes: [], filter: '' })
  vi.clearAllMocks()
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
})
