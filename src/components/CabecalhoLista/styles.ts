import { styled } from 'styled-components'
import { breakpoints, colors } from '../../globalStyles'

export const CabecalhoLista = styled.div`
  margin-bottom: 32px;
  display: flex;
  justify-content: space-between;

  @media (max-width: ${breakpoints.mobile}) {
    display: block;
    margin-bottom: 0;
  }
`
export const LayoutContent = styled.div`
  display: flex;

  h4 {
    font-size: 14px;
    color: ${colors.gray};
  }

  span {
    font-size: 32px;
    font-weight: bold;
  }

  @media (max-width: ${breakpoints.tablet}) {
    margin-bottom: 16px;
  }
`

export const CampoLabel = styled.label`
  padding: 6px;
  background-color: ${colors.white2};
  border: 1px solid ${colors.gray};
  border-radius: 8px;
  display: flex;
  align-items: center;
`

export const CampoInput = styled.input`
  margin-left: 8px;
  background-color: ${colors.white2};
  border: none;
  font-size: 12px;

  &:focus {
    outline: none;
  }
`
export const ContainerTitulos = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  border-bottom: 1px solid ${colors.gray};
  padding: 16px;
`

export const TitulosLista = styled.h3`
  font-size: 14px;
  font-weight: normal;
  color: ${colors.gray};
`

export const Icone = styled.img`
  width: 16px;
  height: 16px;
`
