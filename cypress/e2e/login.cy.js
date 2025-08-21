import HomePage from "../support/pages/HomePage"
import LoginPage from "../support/pages/LoginPage"
import users from "../fixtures/users.json"

describe('Login de Usuário', () => {
  beforeEach(() => {
    cy.visit('/')
    HomePage.acessarLoginCadastro()
  })

  it('Login com sucesso', () => {
    LoginPage.login(users.validUser.email, users.validUser.password)
    cy.contains('Logged in as').should('be.visible')
  })

  it('Login com falha', () => {
    LoginPage.login("fake@email.com", "senhaErrada")
    cy.contains('Your email or password is incorrect!').should('be.visible')
  })
})
