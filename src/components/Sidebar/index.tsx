import { useLocation } from 'react-router-dom'
import Buttons from '../Buttons'
import * as S from './styles'

const SideBar = () => {
  const location = useLocation()
  const currentPath = location.pathname

  return (
    <S.Aside>
      <S.AsideTitle>Lista de contatos</S.AsideTitle>
      <S.ButtonContainer>
        <Buttons
          type="link"
          to="/"
          title="Contatos"
          active={currentPath === '/'}
        >
          <S.LinkContent>
            <S.UserIcon active={currentPath === '/'} />
            Contatos
          </S.LinkContent>
          <S.ChevronIcon active={currentPath === '/'} />
        </Buttons>

        <Buttons
          type="link"
          to="/cadastrar"
          title="Cadastrar Contato"
          active={currentPath === '/cadastrar'}
        >
          <S.LinkContent>
            <S.UserIconPlus active={currentPath === '/cadastrar'} />
            Cadastrar contato
          </S.LinkContent>
          <S.ChevronIcon active={currentPath === '/cadastrar'} />
        </Buttons>
      </S.ButtonContainer>
    </S.Aside>
  )
}

export default SideBar
