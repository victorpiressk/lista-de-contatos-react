import { Provider } from 'react-redux'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import store from './store'
import EstiloGlobal, { Container } from './globalStyles'
import HomeLista from './pages/HomeLista'
import Cadastro from './pages/Cadastro'

const rotas = createBrowserRouter([
  {
    path: '/',
    element: <HomeLista />
  },
  {
    path: '/cadastrar',
    element: <Cadastro />
  }
])

function App() {
  return (
    <>
      <Provider store={store}>
        <EstiloGlobal />
        <Container>
          <RouterProvider router={rotas} />
        </Container>
      </Provider>
    </>
  )
  // 1) Criar uma lista de contatos utilizando o React.
  // 2) Usar o Redux para gestão dos dados.
  // 3) Utilizar o Styled Components para estilização.
  // 4) Os contatos deverão conter as informações:
  // nome completo;
  // e-mail;
  // telefone;
  // 5) Incluir as funcionalidades:
  // adição;
  // remoção;
  // edição dos itens da lista de contatos.
}

export default App
