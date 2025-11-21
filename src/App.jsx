import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import React from 'react'
import SixthComp from './SixthComp'
import SevenComp from './SevenComp'
import EightComp from './EightComp'
import NineComp from './NineComp'
import AComp from './AComp'
// import './App.css'

function App() {
  return (
    <>
      {/* <h1>Welcome to React App</h1>
      <FirstComp />
      <SecComp />
      <ThirdComp />
      <FourComp />
      <FiveComp />
      <SixthComp />
      <SevenComp /> */}

{/* <EightComp /> */}
{/* <NineComp /> */}

<AComp />
    </>
  )
}

class FirstComp extends React.Component{
  render() {
    return <>
      <h1>First Class Component</h1>
    </>
  }
}

const SecComp = class extends React.Component{
  render() {
    return <>
      <h1>Second Class Component</h1>
    </>
  }
}

function ThirdComp(props) {
  return <>
    <h2>Functional Component</h2>
  </>
}

const FourComp = function (props) {
  return <>
    <h3>Second Functional Component</h3>
  </>
}

const FiveComp = (props) => {
  return <>
    <h3>Third Functional Component</h3>
  </>
}

export default App
