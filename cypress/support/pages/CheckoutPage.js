class CheckoutPage {
  finalizarCompra() {
    cy.contains('Proceed To Checkout').click()
    cy.contains('Place Order').click()
    cy.get('[name="name_on_card"]').type("Teste Automação")
    cy.get('[name="card_number"]').type("4111111111111111")
    cy.get('[name="cvc"]').type("123")
    cy.get('[name="expiry_month"]').type("12")
    cy.get('[name="expiry_year"]').type("2026")
    cy.contains('Pay and Confirm Order').click()
  }
}

export default new CheckoutPage()
