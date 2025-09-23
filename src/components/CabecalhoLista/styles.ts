import { styled } from 'styled-components'

export const CabecalhoLista = styled.div`
  margin-bottom: 32px;
  display: flex;
  justify-content: space-between;
`
export const LayoutContent = styled.div`
  display: flex;

  h4 {
    font-size: 14px;
    color: #acacac;
  }

  span {
    font-size: 32px;
    font-weight: bold;
    color: #333;
  }
`

export const LayoutImg = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #d3ffe7;
  height: 64px;
  width: 64px;
  margin-right: 8px;
  border-radius: 50%;
`

export const CampoLabel = styled.label`
  padding: 6px;
  background-color: #f9fbff;
  border: 1px solid #e7e7e7;
  border-radius: 8px;
  display: flex;
  align-items: center;
`

export const CampoInput = styled.input`
  margin-left: 8px;
  background-color: #f9fbff;
  border: none;
  font-size: 12px;

  &:focus {
    outline: none;
  }
`
export const ContainerTitulos = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  border-bottom: 1px solid #eee;
  padding: 16px;
`

export const TitulosLista = styled.h3`
  font-size: 14px;
  font-weight: normal;
  color: #b5b7c0;
`

export const Icone = styled.img`
  width: 16px;
  height: 16px;
`
