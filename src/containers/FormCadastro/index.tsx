import { FormEvent, useState } from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import * as S from './styles'
import { LayoutImg, MainContainer, MainLayout } from '../../globalStyles'
import userIconeCheck from '../../icons/user-check.svg'
import { cadastrar } from '../../store/reducers/contatos'

const FormCadastro = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [telefone, setTelefone] = useState('')

  const validaNome = () => {
    const nomeComoArray = nome.trim().includes(' ')
    return nomeComoArray
  }

  const formatarTelefone = (valor: string) => {
    let numeros = valor.replace(/\D/g, '')

    if (numeros.length > 11) {
      numeros = numeros.substring(0, 11)
    }

    if (numeros.length <= 2) {
      return `(${numeros}`
    } else if (numeros.length <= 6) {
      return `(${numeros.slice(0, 2)}) ${numeros.slice(2)}`
    } else if (numeros.length <= 10) {
      return `(${numeros.slice(0, 2)}) ${numeros.slice(2, 6)}-${numeros.slice(6)}`
    } else {
      return `(${numeros.slice(0, 2)}) ${numeros.slice(2, 7)}-${numeros.slice(7)}`
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const valorFormatado = formatarTelefone(e.target.value)
    setTelefone(valorFormatado)
  }

  const cadastrarContato = (evento: FormEvent) => {
    evento.preventDefault()

    const formValido = validaNome()
    if (formValido !== true) {
      alert('Por favor, insira um nome composto (ex: Victor Pires).')
    } else {
      dispatch(
        cadastrar({
          nome,
          email,
          telefone
        })
      )
      navigate('/')
    }
  }

  return (
    <>
      <MainContainer>
        <MainLayout>
          <S.HeaderLayout>
            <LayoutImg>
              <img src={userIconeCheck} />
            </LayoutImg>
            <S.TituloForm>Novo Contato</S.TituloForm>
          </S.HeaderLayout>
          <S.Formulario onSubmit={cadastrarContato}>
            <S.Campo
              type="text"
              placeholder="Nome completo:"
              required
              value={nome}
              onChange={({ target }) => setNome(target.value)}
            />
            <S.Campo
              type="email"
              placeholder="E-mail:"
              required
              value={email}
              onChange={({ target }) => setEmail(target.value)}
            />
            <S.Campo
              value={telefone}
              onChange={handleChange}
              type="tel"
              placeholder="Telefone: (12) 34567-8910"
              maxLength={15}
              required
            />
            <S.BotaoCadastrar type="submit">Cadastrar</S.BotaoCadastrar>
          </S.Formulario>
        </MainLayout>
      </MainContainer>
    </>
  )
}

export default FormCadastro
