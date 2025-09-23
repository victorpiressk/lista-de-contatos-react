import styled from 'styled-components'

export const Formulario = styled.form`
  max-width: 547px;
  width: 100%;
  font-size: 14px;
  font-weight: bold;
`
export const HeaderLayout = styled.div`
  display: flex;
  align-items: center;
  padding-bottom: 32px;
  margin-bottom: 32px;
  border-bottom: 1px solid #e7e7e7;
`

export const TituloForm = styled.h2`
  color: #acacac;
`

export const Campo = styled.input`
  width: 100%;
  margin-bottom: 8px;
  border-radius: 8px;
  padding: 8px;
  background-color: #f9fbff;
  border: 1px solid #e7e7e7;
  font-size: 12px;
  color: #666666;

  &:focus {
    outline: none;
  }
`

export const BotaoCadastrar = styled.button`
  margin-top: 8px;
  border: none;
  border-radius: 8px;
  padding: 8px 12px;
  background-color: #5932ea;
  color: #fff;
  font-size: 14px;
`
