class ProdutoPage {
  adicionarPrimeiroProdutoAoCarrinho() {
    cy.get('.features_items .product-image-wrapper').first().trigger('mouseover')
    cy.contains('Add to cart').click()
    cy.contains('Continue Shopping').click()
  }

  acessarCarrinho() {
    cy.get('header a[href="/view_cart"]').click()
  }
}

export default new ProdutoPage()
