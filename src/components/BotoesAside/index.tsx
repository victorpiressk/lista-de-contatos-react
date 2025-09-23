import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import * as S from './styles'

const BotoesAside = () => {
  const navegate = useNavigate()
  const [ativo, setAtivo] = useState<'contatos' | 'cadastrar'>('contatos')

  function trocarParaContatos() {
    setAtivo('contatos')
    navegate('/')
  }

  function trocarParaCadastro() {
    setAtivo('cadastrar')
    navegate('/cadastrar')
  }

  return (
    <>
      <S.LinksAside ativo={ativo === 'contatos'} onClick={trocarParaContatos}>
        <S.ContentLink>
          <S.userIcone ativo={ativo === 'contatos'} />
          Contatos
        </S.ContentLink>
        <S.chevronIcon ativo={ativo === 'contatos'} />
      </S.LinksAside>
      <S.LinksAside ativo={ativo === 'cadastrar'} onClick={trocarParaCadastro}>
        <S.ContentLink>
          <S.userIconePlus ativo={ativo === 'cadastrar'} />
          Cadastrar contato
        </S.ContentLink>
        <S.chevronIcon ativo={ativo === 'cadastrar'} />
      </S.LinksAside>
    </>
  )
}

export default BotoesAside
