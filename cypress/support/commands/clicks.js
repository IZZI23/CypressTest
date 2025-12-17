// ------------------- Clicks -------------//
Cypress.Commands.add(
  "clickElement",
  ({ element, options = { getOptions: {}, clickOptions: {} } }) => {
    cy.get(element, options.getOptions)
      .should("exist")
      .click(options.clickOptions);
  }
);

Cypress.Commands.add(
  "clickIndexedElement",
  ({ element, index, options = { getOptions: {}, clickOptions: {} } }) => {
    cy.get(element, options.getOptions)
      .eq(index)
      .should("exist")
      .click(options.clickOptions);
  }
);

Cypress.Commands.add(
  "doubleClickElement",
  ({ element, options = { getOptions: {}, clickOptions: {} } }) => {
    cy.get(element, options.getOptions)
      .should("exist")
      .dblclick(options.clickOptions);
  }
);

Cypress.Commands.add(
  "clickLabel",
  ({ element, label, options = { getOptions: {}, clickOptions: {} } }) => {
    cy.get(element, options.getOptions)
      .contains(label)
      .should("exist")
      .click(options.clickOptions);
  }
);

Cypress.Commands.add(
  "clickWithinElement",
  ({
    element,
    targetElement,
    options = { getOptions: {}, clickOptions: {} },
  }) => {
    cy.get(element, options.getOptions)
      .should("exist")
      .find(targetElement)
      .should("exist")
      .click(options.clickOptions);
  }
);

Cypress.Commands.add(
  "hoverOnTargetElementAndClick",
  ({
    element,
    targetElement,
    button,
    options = { getOptions: {}, clickOptions: {} },
  }) => {
    cy.get(element, options.getOptions)
      .should("exist")
      .find(targetElement)
      .should("exist")
      .then(($ul) => {
        cy.wrap($ul)
          .trigger("mouseover", options.clickOptions)
          .find(button)
          .should("be.visible")
          .trigger("click", options.clickOptions);
      });
  }
);
