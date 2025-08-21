import '@shelex/cypress-allure-plugin';

Cypress.on('uncaught:exception', (err, runnable) => {
  // Ignora erros de JS da aplicação para não falhar o teste
  return false
})
