class CadastroPage {
  preencherFormulario(user) {
    cy.get('[name="name"]').type(user.name)
    cy.get('[data-qa="signup-email"]').type(user.email)
    cy.get('[data-qa="signup-button"]').click()

    cy.get('#id_gender1').click()
    cy.get('#password').type(user.password)

    cy.get('#days').select('10')
    cy.get('#months').select('May')
    cy.get('#years').select('1990')

    cy.get('#first_name').type(user.firstName)
    cy.get('#last_name').type(user.lastName)
    cy.get('#address1').type(user.address)
    cy.get('#state').type(user.state)
    cy.get('#city').type(user.city)
    cy.get('#zipcode').type(user.zipcode)
    cy.get('#mobile_number').type(user.mobile)

    cy.get('[data-qa="create-account"]').click()
  }

 preencherUsuarioExistente(user) {
    cy.get('[data-qa="signup-name"]').type(user.name)
    cy.get('[data-qa="signup-email"]').type(user.email)

    cy.get('[data-qa="signup-button"]').click()
  }
}

export default new CadastroPage()
