import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import Contact from '../../models/Contact'

type ContactsState = {
  items: Contact[]
}

const initialState: ContactsState = {
  items: [
    {
      name: 'Victor Pires',
      email: 'teste@teste.com',
      phone: '(12) 34567-8910',
      id: 1
    }
  ]
}

const contactsSlice = createSlice({
  name: 'contacts',
  initialState,
  reducers: {
    removeContact: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter(
        (contact) => contact.id !== action.payload
      )
    },
    editContact: (state, action: PayloadAction<Contact>) => {
      const index = state.items.findIndex((c) => c.id === action.payload.id)

      if (index >= 0) {
        state.items[index] = action.payload
      }
    },
    addContact: (state, action: PayloadAction<Omit<Contact, 'id'>>) => {
      const existingContact = state.items.find(
        (contact) =>
          contact.email.toLowerCase() === action.payload.email.toLowerCase()
      )

      if (existingContact) {
        alert('Esse contato já está registrado!')
      } else {
        const lastContact = state.items[state.items.length - 1]
        const newContact = {
          ...action.payload,
          id: lastContact ? lastContact.id + 1 : 1
        }
        state.items.push(newContact)
      }
    }
  }
})

export const { removeContact, editContact, addContact } = contactsSlice.actions
export default contactsSlice.reducer
