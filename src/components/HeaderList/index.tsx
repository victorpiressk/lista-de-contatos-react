import { useDispatch, useSelector } from 'react-redux'
import { RootReducer } from '../../store'
import { setTerm } from '../../store/reducers/filter'
import { LayoutImg } from '../../globalStyles'
import iconSearch from '../../assets/icons/search.svg'
import iconUsers from '../../assets/icons/users.svg'
import * as S from './styles'

const HeaderList = () => {
  const dispatch = useDispatch()
  const { term } = useSelector((state: RootReducer) => state.filter)
  const contactsCount = useSelector(
    (state: RootReducer) => state.contacts.items
  )

  return (
    <>
      <S.Header>
        <S.LayoutContent>
          <LayoutImg>
            <img src={iconUsers} alt="Users Icon" />
          </LayoutImg>
          <div>
            <h4>Contatos cadastrados</h4>
            <span>{contactsCount.length}</span>
          </div>
        </S.LayoutContent>

        <div>
          <S.LabelField htmlFor="search">
            <S.Icon src={iconSearch} />
            <S.InputField
              type="text"
              id="search"
              placeholder="Pesquisar"
              value={term}
              onChange={(e) => dispatch(setTerm(e.target.value))}
            />
          </S.LabelField>
        </div>
      </S.Header>

      <S.TitlesContainer>
        <S.ListTitle>Nome</S.ListTitle>
        <S.ListTitle>Email</S.ListTitle>
        <S.ListTitle>Telefone</S.ListTitle>
      </S.TitlesContainer>
    </>
  )
}

export default HeaderList
