import React from 'react'
import NavBar from './components/navbar/NavBar'
import Banner from './components/Banner/Banner'
import RowPost from './components/RowPost/RowPost'
import './App.css'
import {action, originals, comedy} from './urls'


const App = () => {
  return (
    <div classNmae="App">
      <NavBar/>
      <Banner/>
      <RowPost  url={originals} title='Netflix originals'/>
      <RowPost   url={action} title='Actions' isSmall/>
      <RowPost   url={comedy} title='Comedy' isSmall/>

    </div>
  )
}

export default App
