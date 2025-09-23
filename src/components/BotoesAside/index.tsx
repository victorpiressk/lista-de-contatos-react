import * as S from './styles'

const BotoesAside = () => {
  return (
    <>
      <S.TagNavLink to="/">
        {({ isActive }) => (
          <S.BotoesAside ativo={isActive}>
            <S.ContentLink>
              <S.userIcone ativo={isActive} />
              Contatos
            </S.ContentLink>
            <S.chevronIcon ativo={isActive} />
          </S.BotoesAside>
        )}
      </S.TagNavLink>
      <S.TagNavLink to="/cadastrar">
        {({ isActive }) => (
          <S.BotoesAside ativo={isActive}>
            <S.ContentLink>
              <S.userIconePlus ativo={isActive} />
              Cadastrar contato
            </S.ContentLink>
            <S.chevronIcon ativo={isActive} />
          </S.BotoesAside>
        )}
      </S.TagNavLink>
    </>
  )
}

export default BotoesAside
