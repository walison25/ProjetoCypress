import HomePage from "../support/pages/HomePage"
import ProdutoPage from "../support/pages/ProdutoPage"
import CheckoutPage from "../support/pages/CheckoutPage"
import users from "../fixtures/users.json"
import LoginPage from "../support/pages/LoginPage"

describe('Fluxo de Compra', () => {
  before(() => {
    cy.visit('/')
    HomePage.acessarLoginCadastro()
    LoginPage.login(users.validUser.email, users.validUser.password)
  })

  it('Fluxo completo de compra', () => {
    HomePage.acessarCategoriaWomen()
    ProdutoPage.adicionarPrimeiroProdutoAoCarrinho()
    ProdutoPage.acessarCarrinho()
    CheckoutPage.finalizarCompra()
    cy.contains('Congratulations! Your order has been confirmed!').should('be.visible')
  })
})
