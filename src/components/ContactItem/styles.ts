import styled from 'styled-components'

export const ContainerList = styled.ul`
  height: 60vh;
  overflow-y: scroll;
`

export const DataField = styled.input`
  font-size: 14px;
  width: 90%;
  border: none;
  background-color: transparent;
`

export const ActionBar = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
`

export const ListButton = styled.button`
  border: none;
  background-color: transparent;
  cursor: pointer;
`

export const Icon = styled.img`
  width: 16px;
  height: 16px;
`
