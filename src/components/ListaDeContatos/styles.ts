import styled from 'styled-components'
import { breakpoints, colors } from '../../globalStyles'

export const ContainerListas = styled.ul`
  height: 60vh;
  overflow-y: scroll;

  @media (max-width: ${breakpoints.tablet}) {
    height: auto;
  }
`
export const itensListas = styled.li`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  border-bottom: 1px solid ${colors.gray};
  padding: 16px;
`
