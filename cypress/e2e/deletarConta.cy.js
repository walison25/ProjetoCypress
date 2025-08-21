import HomePage from "../support/pages/HomePage"
import LoginPage from "../support/pages/LoginPage"
import users from "../fixtures/users.json"

describe('Deletar Conta', () => {
  beforeEach(() => {
    cy.visit('/')
    HomePage.acessarLoginCadastro()
    LoginPage.login(users.validUser.email, users.validUser.password)
  })

  it.skip('Deve deletar a conta com sucesso', () => {
    //Tirar o skip para deixar de pular
    HomePage.deletarConta()
    cy.contains('Account Deleted!').should('be.visible')
  })
})
