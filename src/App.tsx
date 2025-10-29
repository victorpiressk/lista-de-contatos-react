import { Provider } from 'react-redux'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import store from './store'
import GlobalStyle, { Container } from './globalStyles'
import HomeList from './pages/HomeList'
import Register from './pages/Register'

const routes = createBrowserRouter([
  {
    path: '/',
    element: <HomeList />
  },
  {
    path: '/cadastrar',
    element: <Register />
  }
])

function App() {
  return (
    <Provider store={store}>
      <GlobalStyle />
      <Container>
        <RouterProvider router={routes} />
      </Container>
    </Provider>
  )
}

export default App
