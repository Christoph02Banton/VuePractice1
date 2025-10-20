describe('Company Registration first step', () => {
  beforeEach(() => {
    cy.clearCookies();
    cy.clearLocalStorage();
    cy.visit("https://jcsdportal.jsedevlabs.com/Registration"); // Replace with actual form path
    it("shows errors only after attempting submit", () => {
      cy.get('input[name="IsCompany"][value="false"]').check({ force: true });
      // cy.get('#FirstName').focus().blur();
      // cy.get('#LastName').focus().blur();
      // cy.get('#EmailAddress').focus().blur();
      // cy.get('#ConfirmEmailAddress').focus().blur();
      // cy.pause();
      cy.contains("button", "Continue").click();

      // Then assert errors only if visible
      cy.get('[data-valmsg-for="FirstName"]')
        .should("be.visible")
        .and("contain", "Please specify your first Name");

      cy.get('[data-valmsg-for="LastName"]')
        .should("be.visible")
        .and("contain", "Please specify your last Name");

      cy.get("#EmailAddress-error")
        .should("be.visible")
        .and(($el) => {
          expect($el.text().trim()).to.eq(
            "The Email Address field is required."
          );
        });

      cy.get('[data-valmsg-for="ConfirmEmailAddress"]')
        .should("be.visible")
        .and("contain", "Email addresses do not match");
    });

    it("validates Company Name only when Company is selected", () => {
      // Switch to Company
      cy.get('input[name="IsCompany"][value="true"]').check({ force: true });

      // Attempt submit
      cy.contains("button", "Continue").click();

      cy.get('[data-valmsg-for="CompanyName"]').should(
        "contain",
        "Please specify the Company Name"
      );
    });

    it("hides Company Name validation when Individual is selected", () => {
      cy.get('input[name="IsCompany"][value="false"]').check({ force: true });
      cy.contains("button", "Continue").click();

      cy.get('[data-valmsg-for="CompanyName"]').should("not.be.visible");
    });

    it("shows email mismatch error only after typing", () => {
      cy.get('input[name="IsCompany"][value="false"]').check({ force: true });
      cy.get("#EmailAddress").type("user@example.com");
      cy.get("#ConfirmEmailAddress").type("wrong@example.com");
      cy.contains("button", "Continue").click();

      cy.get('[data-valmsg-for="ConfirmEmailAddress"]').should(
        "contain",
        "Email addresses do not match"
      );
    });
    it("shows email invalid only after typing", () => {
      cy.get('input[name="IsCompany"][value="false"]').check({ force: true });
      cy.get("#EmailAddress").type("u");
      cy.contains("button", "Continue").click();

      cy.get('[data-valmsg-for="EmailAddress"]')
        .find("#EmailAddress-error")
        .should("have.text", "Invalid email format.");
    });

    it("accepts matching emails and filled fields", () => {
      cy.get('input[name="IsCompany"][value="false"]').check({ force: true });

      cy.get("#title").select("Mr.");
      cy.get("#FirstName").type("John");
      cy.get("#MiddleName").type("M.");
      cy.get("#LastName").type("Doe");
      cy.get("#EmailAddress").type("john.doe@example.com");
      cy.get("#ConfirmEmailAddress").type("john.doe@example.com");

      cy.contains("button", "Continue").click();

      // No visible validation errors
      cy.get(".help-inline:visible").should("have.length", 0);
    });
  });
});
