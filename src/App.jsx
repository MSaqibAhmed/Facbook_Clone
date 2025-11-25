import React from 'react'
import Header from './Components/Header'
import LeftSide from './Components/LeftSide'
import Main from './Components/Main'
import RihtSide from './Components/RihtSide'

const App = () => {
  return (
   <div>
      {/* Header Component  */}
      <Header />

      <div className="flex justify-between">
        {/* left side bar  */}
        <LeftSide />

        {/* middle Content  */}
        <Main />

        {/* right side bar  */}
          <RihtSide />
      </div>
    </div>
  )
}

export default App
