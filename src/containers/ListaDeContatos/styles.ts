import styled from 'styled-components'

export const MainContainer = styled.main`
  padding: 0 40px;
  height: 100vh;
  background-color: #fafbff;
`

export const LayoutLista = styled.div`
  display: block;
  margin: 40px 72px;
  padding: 32px 48px;
  background-color: #fff;
  border-radius: 32px;
`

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
