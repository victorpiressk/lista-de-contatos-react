import styled from 'styled-components'
import { colors } from '../../globalStyles'

export const Formulario = styled.form`
  max-width: 547px;
  width: 100%;
  font-size: 14px;
  font-weight: bold;

  input {
    width: 100%;
    margin-bottom: 8px;
    border-radius: 8px;
    padding: 8px;
    background-color: ${colors.white2};
    border: 1px solid ${colors.gray};
    font-size: 12px;
    color: ${colors.gray};

    &:focus {
      outline: none;
    }
  }
`
export const HeaderLayout = styled.div`
  display: flex;
  align-items: center;
  padding-bottom: 32px;
  margin-bottom: 32px;
  border-bottom: 1px solid ${colors.gray};
`

export const TituloForm = styled.h2`
  color: ${colors.gray};
`
