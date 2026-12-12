/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from 'react'

const UIContext = createContext(null)

export function UIProvider({ children }) {
  const [productModal, setProductModal] = useState(null)
  const [scentModal, setScentModal] = useState(false)
  return (
    <UIContext.Provider value={{ productModal, setProductModal, scentModal, setScentModal }}>
      {children}
    </UIContext.Provider>
  )
}

export function useUI() {
  return useContext(UIContext)
}
