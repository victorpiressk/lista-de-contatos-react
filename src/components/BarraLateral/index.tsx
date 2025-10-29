import { useLocation } from 'react-router-dom'
import Buttons from '../Buttons'
import * as S from './styles'

const BarraLateral = () => {
  const location = useLocation()
  const currentPath = location.pathname

  return (
    <>
      <S.Aside>
        <S.TituloAside>Lista de contatos</S.TituloAside>
        <S.ButtonContainer>
          <Buttons
            type="link"
            to="/"
            title="Contatos"
            active={currentPath === '/'}
          >
            <S.ContentLink>
              <S.userIcone active={currentPath === '/'} />
              Contatos
            </S.ContentLink>
            <S.chevronIcon active={currentPath === '/'} />
          </Buttons>
          <Buttons
            type="link"
            to="/cadastrar"
            title="Cadastrar Contato"
            active={currentPath === '/cadastrar'}
          >
            <S.ContentLink>
              <S.userIconePlus active={currentPath === '/cadastrar'} />
              Cadastrar contato
            </S.ContentLink>
            <S.chevronIcon active={currentPath === '/cadastrar'} />
          </Buttons>
        </S.ButtonContainer>
      </S.Aside>
    </>
  )
}
export default BarraLateral
