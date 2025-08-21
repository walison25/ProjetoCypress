class HomePage {
  acessarLoginCadastro() {
    cy.get('a[href="/login"]').click()
  }

  acessarCategoriaWomen() {
    cy.contains('Women').click()
    cy.contains('Tops').click()
  }

  deletarConta() {
    cy.contains('Delete Account').click()
  }
}

export default new HomePage()