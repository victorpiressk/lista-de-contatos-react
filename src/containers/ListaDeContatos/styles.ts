import styled from 'styled-components'

export const ContainerListas = styled.ul`
  height: 60vh;
  overflow-y: scroll;
`
export const itensListas = styled.li`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  border-bottom: 1px solid #eee;
  padding: 16px;
`
