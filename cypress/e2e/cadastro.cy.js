import HomePage from "../support/pages/HomePage"
import CadastroPage from "../support/pages/CadastroPage"
import users from "../fixtures/users.json"
import { faker } from '@faker-js/faker'

describe('Cadastro de Usuário', () => {
  let user

  beforeEach(() => {
    user = {
      name: faker.person.firstName(),
      email: users.validUser.email,
      password: users.validUser.password,
      firstName: faker.person.firstName(),
      lastName: faker.person.lastName(),
      address: faker.location.streetAddress(),
      state: faker.location.state(),
      city: faker.location.city(),
      zipcode: "12345",
      mobile: "11999999999"
    }
    cy.visit('/')
    HomePage.acessarLoginCadastro()
  })

  it('Cadastro com sucesso', () => {
    CadastroPage.preencherFormulario(user)
    cy.contains('Account Created!').should('be.visible')
  })

  it('Cadastro com email já existente', () => {
    CadastroPage.preencherUsuarioExistente(user)
    cy.contains('Email Address already exist!').should('be.visible')
  })
})
