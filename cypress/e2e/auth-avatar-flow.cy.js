import { selectorAuth } from "../support/selectors/selectorsAuth";
import { selectorCore } from "../support/selectors/selectorsCore";
import { selectorProfile } from "../support/selectors/selectorsProfile";

describe("Authorize and change avatar", function () {
  // Declare variable to store data from fixtures file
  let data;
  // ENV variables
  const username = Cypress.env("EMAIL");
  const password = Cypress.env("PASSWORD");
  const origin = Cypress.env("ORIGIN");
  // URL variables
  const loginPageUrl = `${origin}${Cypress.env("LOGIN_PAGE")}`;
  const homePageUrl = `${origin}${Cypress.env("HOME_PAGE")}`;
  const settingsPageUrl = `${origin}${Cypress.env("DASHBOARD_SETTINGS_PAGE")}`;
  const editProfilePageUrl = `${origin}${Cypress.env(
    "DASHBOARD_SETTINGS_EDIT_PROFILE_PAGE"
  )}`;

  /* Load the data from fixtures file */
  before(function () {
    cy.fixture(`data_en`).then(function (staticData) {
      data = staticData;
    });
  });

  //beforePrecondition: Open login page
  beforeEach(function () {
    cy.visit(loginPageUrl, {
      onBeforeLoad(win) {
        win.localStorage.setItem("sk", "YJyKb5bbs0XkjR5DmPrD");
      },
    });
    cy.checkPageUrl({ url: loginPageUrl });
  });

  it("Authorize and change avatar", function () {
    // Avatar image path declaration
    const avatarPath = "cypress/fixtures/avatar.jpg";
    // Interception of file upload API
    cy.intercept("PUT", "/api/users/39273").as("uploadAvatar");
    cy
      // Click on "Login" button
      .clickElement({
        element: selectorAuth.loginButton,
      })
      // Fill out email field
      .fillOutElement({
        element: selectorAuth.emailField,
        template: username,
      })
      // Fill out password field
      .fillOutElement({
        element: selectorAuth.passwordField,
        template: password,
      })
      // Click "Login" button
      .clickElement({
        element: selectorAuth.loginButton,
      });

    // ...and user should be on home page.
    cy.checkPageUrl({ url: homePageUrl });
    cy.reload();
    cy.checkPageUrl({ url: homePageUrl });
    // Click on Profie IMG to get to settings page
    cy.clickElement({
      element: selectorProfile.profileUserAvatar,
    })
      // Check settings page url
      .checkPageUrl({ url: settingsPageUrl });
    // Click on Edit Icon to get to "edit profile" page
    cy.get(selectorProfile.profileAvatar)
      .parent()
      .within(() => {
        cy.clickElement({
          element: selectorProfile.miniButton,
        });
      })
      // Check edit profile page url
      .checkPageUrl({ url: editProfilePageUrl });
    // Save profile avatar source for further check
    cy.get(selectorProfile.profileAvatar).invoke("attr", "src").as("oldAvatar");
    // Click on "Edit Photo" button
    cy.clickLabel({
      element: selectorCore.div,
      label: data.buttonLabels.editPhoto,
    });
    // Get input and upload file
    cy.get(selectorCore.fileInput)
      .should("exist")
      .selectFile(avatarPath, { force: true });
    // Click on save button
    cy.clickElement({
      element: selectorProfile.saveButton,
    });
    // Wait for request
    cy.wait("@uploadAvatar").then((interception) => {
      expect(interception.response.statusCode).to.be.oneOf([200, 201]);
    });
    // Compare image sources
    cy.get("@oldAvatar").then((oldSrc) => {
      cy.get(selectorProfile.profileAvatar)
        .invoke("attr", "src")
        .should("not.eq", oldSrc);
    });
  });
});
