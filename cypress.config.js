const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: "https://www.automationexercise.com/",
    viewportWidth: 700,
    viewportHeight: 450,

    setupNodeEvents(on, config) {
    //Plugin para integrar o Allure Reporter no Cypress com suporte da Allure API.
      require('@shelex/cypress-allure-plugin/writer')(on, config);
      return config;
    },


  },
});
