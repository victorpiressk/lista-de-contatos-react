import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { remover, editar } from '../../store/reducers/contatos'
import ContatosClass from '../../models/Contatos'
import iconeEdit from '../../assets/icons/edit.svg'
import iconeExcluir from '../../assets/icons/user-x.svg'
import iconSave from '../../assets/icons/save.svg'
import iconStop from '../../assets/icons/x-square.svg'
import * as S from './styles'

const Lista = ({
  nome: nomeOriginal,
  email: emailOriginal,
  telefone: telefoneOriginal,
  id
}: ContatosClass) => {
  const dispatch = useDispatch()
  const [estaEditando, setEstaEditando] = useState(false)
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [telefone, setTelefone] = useState('')

  useEffect(() => {
    if (nomeOriginal.length > 0) {
      setNome(nomeOriginal)
    }

    if (emailOriginal.length > 0) {
      setEmail(emailOriginal)
    }

    if (telefoneOriginal.length > 0) {
      setTelefone(telefoneOriginal)
    }
  }, [nomeOriginal, emailOriginal, telefoneOriginal])

  function cancelarEdicao() {
    setEstaEditando(false)
    setNome(nomeOriginal)
    setEmail(emailOriginal)
    setTelefone(telefoneOriginal)
  }

  return (
    <>
      <S.CampoDados
        disabled={!estaEditando}
        value={nome}
        onChange={(e) => setNome(e.target.value)}
      />
      <S.CampoDados
        disabled={!estaEditando}
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <S.CampoDados
        disabled={!estaEditando}
        value={telefone}
        onChange={(e) => setTelefone(e.target.value)}
      />
      {estaEditando ? (
        <S.BarraAcoes>
          <S.BotaoLista
            type="button"
            onClick={() => {
              dispatch(
                editar({
                  nome,
                  email,
                  telefone,
                  id
                })
              )
              setEstaEditando(false)
            }}
          >
            <S.Icone src={iconSave} />
          </S.BotaoLista>
          <S.BotaoLista type="button" onClick={cancelarEdicao}>
            <S.Icone src={iconStop} />
          </S.BotaoLista>
        </S.BarraAcoes>
      ) : (
        <S.BarraAcoes>
          <S.BotaoLista type="button" onClick={() => setEstaEditando(true)}>
            <S.Icone src={iconeEdit} />
          </S.BotaoLista>
          <S.BotaoLista type="button" onClick={() => dispatch(remover(id))}>
            <S.Icone src={iconeExcluir} />
          </S.BotaoLista>
        </S.BarraAcoes>
      )}
    </>
  )
}

export default Lista
