import React from 'react'
import ConnectWallet from './components/ConnectWallet'
import SetTodo from './components/SetTodo'
import {ethers} from 'ethers'
import TodoToggled from './components/TodoToggled'
import TodoList from './components/TodoList'
import DeleteTodo from './components/Delete'
const App = () => {
  return (
    <div className='w-full min-h-screen bg-[#030712]'>
      <ConnectWallet/>
     <SetTodo/>
     <TodoToggled/>
     <TodoList/>
     <DeleteTodo/>
    </div>
  )
}

export default App

