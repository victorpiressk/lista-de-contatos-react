import { useSelector } from 'react-redux'
import ContactItem from '../ContactItem'
import HeaderList from '../HeaderList'
import { RootReducer } from '../../store'
import { MainContainer, MainLayout } from '../../globalStyles'
import * as S from './styles'

const ContactListPage = () => {
  const { items } = useSelector((state: RootReducer) => state.contacts)
  const { term } = useSelector((state: RootReducer) => state.filter)

  const filterContacts = () => {
    if (!term || term.trim() === '') return items

    const lowerTerm = term.toLowerCase()

    return items.filter((item) => {
      return (
        item.name.toLowerCase().includes(lowerTerm) ||
        item.email.toLowerCase().includes(lowerTerm) ||
        item.phone.toLowerCase().includes(lowerTerm)
      )
    })
  }

  const contacts = filterContacts()

  return (
    <MainContainer>
      <MainLayout>
        <HeaderList />
        <S.ListContainer>
          {contacts.map((contact) => (
            <S.ListItem key={contact.email}>
              <ContactItem
                name={contact.name}
                email={contact.email}
                phone={contact.phone}
                id={contact.id}
              />
            </S.ListItem>
          ))}
        </S.ListContainer>
      </MainLayout>
    </MainContainer>
  )
}

export default ContactListPage
