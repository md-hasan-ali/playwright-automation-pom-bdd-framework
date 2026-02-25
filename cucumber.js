module.exports = {
  default: {
    require: [
      "step-definitions/*.js", "support/*.js"
    ],
    format: [
    'progress',
    'allure-cucumberjs/reporter'
    ],
    publishQuiet: true,
    formatOptions: {
      resultsDir: 'allure-results'
    },
    timeout: 60000,
  }
};
