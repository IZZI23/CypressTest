Cypress.Commands.add(
  "checkPageUrl",
  ({ url, options = { urlOptions: {} } }) => {
    cy.url(options.urlOptions).should("contain", url);
  }
);

Cypress.Commands.add(
  "fillOutElement",
  ({ element, template, options = { getOptions: {}, typeOptions: {} } }) => {
    cy.get(element, options.getOptions)
      .should("exist")
      .clear()
      .invoke("attr", "autocomplete", "off")
      .and("be.empty")
      .type(template, options.typeOptions)
      .should("have.value", template);
  }
);

Cypress.Commands.add(
  "fillOutIndexedElement",
  ({
    element,
    template,
    index,
    options = { getOptions: {}, typeOptions: {} },
  }) => {
    cy.get(element, options.getOptions)
      .eq(index)
      .should("exist")
      .clear()
      .invoke("attr", "autocomplete", "off")
      .and("be.empty")
      .type(template, options.typeOptions)
      .should("have.value", template);
  }
);

Cypress.Commands.add(
  "fillOutSeveralElements",
  ({ block, fields, options = { getOptions: {}, typeOptions: {} } }) => {
    cy.get(block, options.getOptions)
      .should("exist")
      .within(() => {
        // Iterate through each field and fill it out
        fields.forEach(({ element, template }) => {
          cy.get(element, options.getOptions)
            .should("exist")
            .clear()
            .invoke("attr", "autocomplete", "off")
            .and("be.empty")
            .type(template, options.typeOptions)
            .should("have.value", template);
        });
      });
  }
);
