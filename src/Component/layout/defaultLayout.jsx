import React from 'react'
import Footer from './Footer'
import Header from './Header'

const defaultLayout = ({children}) => {
  return (
    <>
    <Header/>
    {children}
    <Footer/>
    </>
  )
}

export default defaultLayout