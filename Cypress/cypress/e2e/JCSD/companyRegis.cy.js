describe("Company Registration first step", () => {
    beforeEach(() => {
      // cy.clearCookies();
      // cy.clearLocalStorage();
      cy.visit("https://jcsdportal.jsedevlabs.com/Registration"); // Replace with actual form path
   
    });
      it("shows errors only after attempting submit", () => {
        cy.get('input[name="IsCompany"][value="true"]').check({ force: true });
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
        cy.get('input[name="IsCompany"][value="true"]').check({ force: true });
        cy.get("#EmailAddress").type("user@example.com");
        cy.get("#ConfirmEmailAddress").type("wrong@example.com");
        cy.contains("button", "Continue").click();
 
        cy.get('[data-valmsg-for="ConfirmEmailAddress"]').should(
          "contain",
          "Email addresses do not match"
        );
      });
      it("shows email invalid only after typing", () => {
        cy.get('input[name="IsCompany"][value="true"]').check({ force: true });
        cy.get("#EmailAddress").type("u");
        cy.contains("button", "Continue").click();
 
        cy.get('[data-valmsg-for="EmailAddress"]')
          .find("#EmailAddress-error")
          .should("have.text", "Invalid email format.");
      });
 
      it("accepts matching emails and filled fields", () => {
        cy.get('input[name="IsCompany"][value="true"]').check({ force: true });
        cy.get("#CompanyName").type("Test Company");
        cy.get("#title").select("Mr.");
        cy.get("#FirstName").type("John");
        cy.get("#MiddleName").type("M.");
        cy.get("#LastName").type("Doe");
        cy.get("#EmailAddress").type("john.doe@example.com");
        cy.get("#ConfirmEmailAddress").type("john.doe@example.com");
 
        cy.contains("button", "Continue").click();
 
        // No visible validation errors
        cy.get(".help-inline:visible").should("have.length", 0);
        cy.get("#registrationStep2").should("be.visible");
 
      });
 
});
    describe("Company Registration second step", () => {
      beforeEach(() => {
        // cy.clearCookies();
        // cy.clearLocalStorage();
        cy.visit("https://jcsdportal.jsedevlabs.com/Registration"); // Replace with actual form path
        // Fill and submit first page
        cy.get('input[name="IsCompany"][value="true"]').check({ force: true });
        cy.get("#CompanyName").type("Test Company");
        cy.get("#title").select("Mr.");
        cy.get("#FirstName").type("John");
        cy.get("#MiddleName").type("M.");
        cy.get("#LastName").type("Doe");
        cy.get("#EmailAddress").type("john.doe@example.com");
        cy.get("#ConfirmEmailAddress").type("john.doe@example.com");
        cy.contains("button", "Continue").click();
        cy.get("#registrationStep2").should("be.visible");
       
      });
 
      it('should display all required fields on the second page', () => {
        // Verify all page elements are present and visible
        cy.contains('Company Address').should('be.visible');
        cy.get('input[placeholder="Street Address"]').should('be.visible');
        cy.get('select#permanentAddressCountry').should('be.visible');
        cy.contains('Mailing Address').should('be.visible');
        cy.get('select#mailingAddressCountry').should('be.visible');
        cy.contains('Preferred Company Phone Number').should('be.visible');
        cy.get('input[placeholder="Area Code"]').should('be.visible');
        cy.get('input[placeholder="Phone Number"]').should('be.visible');
        cy.contains('Company TIN').should('be.visible');
        cy.get('input[placeholder="Identification Number"]').should('be.visible');
        cy.contains('Date of incorporation').should('be.visible');
        cy.get('input[placeholder="Day"]').should('be.visible');
        cy.get('input[placeholder="Month"]').should('be.visible');
        cy.get('#dateOfIncorporationYear').should('be.visible');
    });
    it('should fill and submit the form with complete and valid information', () => {
        // Fill Company Address
         cy.get('#permanentAddressStreet').clear('123 Business Street');
        cy.get('#permanentAddressStreet').type('123 Business Street');
        cy.get('#permanentAddressLine1').clear();
        cy.get('#permanentAddressLine1').type('Suite 100');
        cy.get('#permanentAddressCity').clear();
        cy.get('#permanentAddressCity').type('Kingston');
        cy.get('#permanentAddressCountry').select('e7681f0d-7c48-4e43-945b-c33f4e30d1d6');
        cy.get('#permanentAddressProvince').clear();
        cy.get('#permanentAddressProvince').type('St. Andrew');
        cy.get('#permanentAddressPostalCode').clear();
        cy.get('#permanentAddressPostalCode').type('12345');
        cy.get('#mailingAddressStreet').clear();
        cy.get('#mailingAddressStreet').type('456 Mailing Avenue');
        cy.get('#mailingAddressLine1').clear();
        cy.get('#mailingAddressLine1').type('P.O. Box 789');
        cy.get('#mailingAddressCity').clear();
        cy.get('#mailingAddressCity').type('Spanish Town');
        cy.get('#mailingAddressCountry').select('e7681f0d-7c48-4e43-945b-c33f4e30d1d6');
        cy.get('#mailingAddressProvince').clear();
        cy.get('#mailingAddressProvince').type('St. Catherine');
        cy.get('#mailingAddressPostalCode').clear();
        cy.get('#mailingAddressPostalCode').type('67890');
        cy.get('#preferredPhoneCode').clear();
        cy.get('#preferredPhoneCode').type('876');
        cy.get('#dateOfBirthDay').clear();
        cy.get('#dateOfBirthDay').type('15');
        cy.get('#dateOfBirthMonth').clear();
        cy.get('#dateOfBirthMonth').type('06');
        cy.get('#dateOfIncorporationYear').clear();
        cy.get('#dateOfIncorporationYear').type('2000');
        // Submit the form
        cy.get('.col-md-7 > .form-fields > .form-fields-submit > :nth-child(2) > .btn').click();
        // Add an assertion here to verify successful submission, e.g., check for URL change or a success message
        cy.url().should('not.contain', 'RegistrationStep2'); // Example assertion
    });
    it('should display error messages when submitting with invalid information', () => {
        // Attempt to submit with invalid data in various fields
        cy.get('#permanentAddressStreet').type("aieuhdwyebdwebwjeiundwd");
        cy.get('#preferredPhoneCode').type("abc");
        cy.get('#preferredPhoneNumber').type("123");
        cy.get('#taxInfoNumber').type("invalid-tin");
        cy.get('#dateOfBirthDay').type("99");
        cy.get('#dateOfBirthMonth').type("99");
        cy.get('#dateOfIncorporationYear').type("3000");
        // Submit the form
         cy.get('.col-md-7 > .form-fields > .form-fields-submit > :nth-child(2) > .btn').click();
 
        // Check for validation error messages
        cy.get('.field-validation-error, .error, .text-danger').should('be.visible');
    });
    it('should not allow TIN, phone number to be letters', () => {
        // Fill Company info
        cy.cy.get('#permanentAddressStreet').type("123 Business Street");
        cy.get('#permanentAddressCity').type("Kingston");
        cy.get('#permanentAddressCountry').select("Jamaica");
        cy.get('#permanentAddressProvince').type('St. Andrew');
        cy.get("#mailAddressSameAsPermanent").check(); // Check 'same as company address'
        // Attempt to enter letters in TIN and phone number fields
        cy.get('#preferredPhoneCode').type('afwj');
        cy.get('#preferredPhoneNumber').type('abcdefg');
        cy.get('#taxInfoNumber').type.type('abcdefghi');
        cy.get('#dateOfBirthDay').type("15");
        cy.get('#dateOfBirthMonth').type("06");
        cy.get('#dateOfIncorporationYear').type("2000");
        // Attempt to submit the form
        cy.get('.col-md-7 > .form-fields > .form-fields-submit > :nth-child(2) > .btn').click();
    });
    it('should hide mailing address when "same as company address" is checked', () => {
        // Check the box
        cy.get('#mailAddressSameAsPermanent').check();
        // Verify mailing address fields are not visible
        cy.get('#mailingAddressStreet').should('not.be.visible');
        cy.get('#mailingAddressCity').should('not.be.visible');
    });
    it('should validate field length limits', () => {
        const longString = 'a'.repeat(500); // A very long string
        // Test street address
        cy.get('#permanentAddressStreet').type(longString);
        cy.get('#permanentAddressCity').type(longString);
        // Submit and check for validation errors related to length
        cy.get('.col-md-7 > .form-fields > .form-fields-submit > :nth-child(2) > .btn').click();
        cy.get('.field-validation-error, .error, .text-danger').should('be.visible');
    });
    it('should handle special characters in text fields', () => {
        const specialChars = '!@#$%^&*()_+-=[]{}|;:\'",.<>?';
        // Fill fields with special characters
         cy.get('#permanentAddressStreet').type(`123 Test St ${specialChars}`);
        cy.get('#permanentAddressCity').type(`Test City ${specialChars}`);
    });
    it('should show validation for all required fields when submitting empty', () => {
        // Click continue without filling anything
        cy.get('.col-md-7 > .form-fields > .form-fields-submit > :nth-child(2) > .btn').click();
        // Check for validation messages on multiple required fields
        cy.get('[data-valmsg-for="PermanentAddress.StreetAddress"]').should('be.visible');
        cy.get('[data-valmsg-for="PermanentAddress.City"]').should('be.visible');
        cy.get('[data-valmsg-for="PreferredPhoneNumber"]').should('be.visible');
        cy.get('[data-valmsg-for="CompanyTIN"]').should('be.visible');
        cy.get('[data-valmsg-for="DateOfIncorporation"]').should('be.visible');
    });
 
      // it("accepts matching emails and filled fields", () => {
      //   cy.get("#permanentAddressStreet").clear().type("Spalding P.O");
      //   cy.get("#permanentAddressLine1").clear().type("Clarendon");
      //   cy.get("#permanentAddressCity").clear().type("Spalding's");
      //   cy.get("#permanentAddressCountry").select("Jamaica");
      //   cy.get("#permanentAddressProvince").clear().type("Clarendon");
      //   cy.get("#permanentAddressPostalCode").clear().type("JMDCN25");
 
      //   // Ensure the checkbox for mailing address is checked
      //   cy.get("#mailAddressSameAsPermanent").check();
 
      //   // Preferred phone number
      //   cy.get("#preferredPhoneCode").clear().type("876");
      //   cy.get("#preferredPhoneNumber").clear().type("9271680");
 
      //   // Identification Information
      //   cy.get("#taxInfoNumber").clear().type("123456789");
 
      //   // Date of Birth
      //   cy.get("#dateOfBirthDay").clear().type("9");
      //   cy.get("#dateOfBirthMonth").clear().type("9");
      //   cy.get("#dateOfIncorporationYear").clear().type("2002");
 
      //   // Submit form (if needed)
      //   cy.contains("button", "Continue").click({ force: true });
      // })
 
     
        //    it('should scroll the viewer to bottom and then submit', () => {
 
  //     // Scroll to bottom of the PDF viewer
  //     cy.get('#viewerContainer')
  //       .scrollTo('bottom', { duration: 1000 })  // Smooth scroll to bottom
  //       .should('exist');
 
  //     // Optional: Wait for final page(s) to load if needed
  //     cy.get('.page[data-page-number="5"][data-loaded="true"]', { timeout: 5000 }).should('exist');
 
  //     // Click the submit button
  //     cy.contains('button', 'Agree & Submit')
  //     .should('be.visible')
  //     .should('not.be.disabled')  // Ensure it's enabled
  //     .click();
  //   });
    });
 
     describe("Company Registration third step", () => {
      before(() => {
        // cy.clearCookies();
        // cy.clearLocalStorage();
        cy.visit("https://jcsdportal.jsedevlabs.com/Registration"); // Replace with actual form path
        // Fill and submit first page
        cy.get('input[name="IsCompany"][value="true"]').check({ force: true });
        cy.get("#CompanyName").type("Test Company");
        cy.get("#title").select("Mr.");
        cy.get("#FirstName").type("John");
        cy.get("#MiddleName").type("M.");
        cy.get("#LastName").type("Doe");
        cy.get("#EmailAddress").type("john.doe@example.com");
        cy.get("#ConfirmEmailAddress").type("john.doe@example.com");
        cy.contains("button", "Continue").click();
        cy.get("#registrationStep2").should("be.visible");
        cy.get("#permanentAddressStreet").clear().type("Spalding P.O");
        cy.get("#permanentAddressLine1").clear().type("Clarendon");
        cy.get("#permanentAddressCity").clear().type("Spalding's");
        cy.get("#permanentAddressCountry").select("Jamaica");
        cy.get("#permanentAddressProvince").clear().type("Clarendon");
        cy.get("#permanentAddressPostalCode").clear().type("JMDCN25");
 
        // Ensure the checkbox for mailing address is checked
        cy.get("#mailAddressSameAsPermanent").check();
 
        // Preferred phone number
        cy.get("#preferredPhoneCode").clear().type("876");
        cy.get("#preferredPhoneNumber").clear().type("9271680");
 
        // Identification Information
        cy.get("#taxInfoNumber").clear().type("123456789");
 
        // Date of Birth
        cy.get("#dateOfBirthDay").clear().type("9");
        cy.get("#dateOfBirthMonth").clear().type("9");
        cy.get("#dateOfIncorporationYear").clear().type("2002");
 
        // Submit form (if needed)
        cy.get('#registrationStep2 .form-fields-submit-continue').click();
       
       
      });
      it("should show error if security answer is empty when submit button is pressed", () => {
        cy.get('#registrationStep3 .form-fields-submit-continue').click();
       
        cy.get('[data-valmsg-for="Username1"]').should('contain', 'The Username field is required.');
        cy.get('[data-valmsg-for="NewPassword"]').should('contain', 'The Password field is required.');
        cy.get('[data-valmsg-for="PasswordConfirm"]').should('contain', 'The Password Confirm field is required.')
        cy.get('[data-valmsg-for="Question1"]').should('contain', 'The Question 1 field is required.');
        cy.get('[data-valmsg-for="Answer1"]').should('contain', 'The Answer 1 field is required.')
        cy.get('[data-valmsg-for="Question2"]').should('contain', 'The Question 2 field is required.');
        cy.get('[data-valmsg-for="Answer2"]').should('contain', 'The Answer 2 field is required.')
        cy.get('[data-valmsg-for="Question3"]').should('contain', 'The Question 3 field is required.');
        cy.get('[data-valmsg-for="Answer3"]').should('contain', 'The Answer 3 field is required.')
 
      });
 
     
 
    });
 
   describe('Registration Tests - 4th Page', () => {
    before(() => {
        cy.visit('https://jcsdportal.jamstockex.com/Registration');
        cy.get('.entity-type > :nth-child(2)').click();
        cy.get(':nth-child(2) > #IsCompany').check();
        cy.get('#CompanyName').clear('C');
        cy.get('#CompanyName').type('Charles inc');
        cy.get('#title').select('Mr.');
        cy.get('#FirstName').clear('C');
        cy.get('#FirstName').type('Charles');
        cy.get('#MiddleName').type('Jues');
        cy.get('#LastName').type('Doe');
        cy.get('#EmailAddress').clear('c');
        cy.get('#EmailAddress').type('charles@gmail.com');
        cy.get('#EmailAddress').click();
        cy.get('#EmailAddress').clear('charles@gmail.com');
        cy.get('#EmailAddress').type('charles@gmail.com');
        cy.get('#ConfirmEmailAddress').type('charles@gmail.com');
        cy.get('.form-fields-submit > .btn').click();
        cy.get('#permanentAddressStreet').clear('123 Business Street');
        cy.get('#permanentAddressStreet').type('123 Business Street');
        cy.get('#permanentAddressLine1').clear();
        cy.get('#permanentAddressLine1').type('Suite 100');
        cy.get('#permanentAddressCity').clear();
        cy.get('#permanentAddressCity').type('Kingston');
        cy.get('#permanentAddressCountry').select('e7681f0d-7c48-4e43-945b-c33f4e30d1d6');
        cy.get('#permanentAddressProvince').clear();
        cy.get('#permanentAddressProvince').type('St. Andrew');
        cy.get('#permanentAddressPostalCode').clear();
        cy.get('#permanentAddressPostalCode').type('12345');
        cy.get('#mailingAddressStreet').clear();
        cy.get('#mailingAddressStreet').type('456 Mailing Avenue');
        cy.get('#mailingAddressLine1').clear();
        cy.get('#mailingAddressLine1').type('P.O. Box 789');
        cy.get('#mailingAddressCity').clear();
        cy.get('#mailingAddressCity').type('Spanish Town');
        cy.get('#mailingAddressCountry').select('e7681f0d-7c48-4e43-945b-c33f4e30d1d6');
        cy.get('#mailingAddressProvince').clear();
        cy.get('#mailingAddressProvince').type('St. Catherine');
        cy.get('#mailingAddressPostalCode').clear();
        cy.get('#mailingAddressPostalCode').type('67890');
        cy.get('#preferredPhoneCode').clear();
        cy.get('#preferredPhoneCode').type('876');
        cy.get('#dateOfBirthDay').clear();
        cy.get('#dateOfBirthDay').type('15');
        cy.get('#dateOfBirthMonth').clear();
        cy.get('#dateOfBirthMonth').type('06');
        cy.get('#dateOfIncorporationYear').clear();
        cy.get('#dateOfIncorporationYear').type('2000');
        cy.get('#permanentAddressStreet').clear();
        cy.get('#permanentAddressStreet').type('123 Business Street');
        cy.get('#preferredPhoneNumber').clear('5551234');
        cy.get('#preferredPhoneNumber').type('5551234');
        cy.get('#taxInfoNumber').clear('12');
        cy.get('#taxInfoNumber').type('123456789');
        cy.get('.col-md-7 > .form-fields > .form-fields-submit > :nth-child(2) > .btn').click();
        cy.get('#username').clear('C');
        cy.get('#username').type('Charles');
        cy.get('#username').clear('Charlesr');
        cy.get('#username').type('Charlesrix');
        cy.get('#password').click();
        cy.get('ul > :nth-child(5)').click();
        cy.get('ul > :nth-child(5)').click();
        cy.get('ul > :nth-child(5)').click();
        cy.get('ul > :nth-child(5)').click();
        cy.get('ul > :nth-child(5)').click();
        cy.get('#password').clear('Ad123c@S');
        cy.get('#password').type('Ad123c@S');
        cy.get('#passwordConfirm').clear('Ad123c@S');
        cy.get('#passwordConfirm').type('Ad123c@S');
        cy.get('#question1').clear('t');
        cy.get('#question1').type('this');
        cy.get('#question1Answer').clear();
        cy.get('#question1Answer').type('that');
        cy.get('#question2').clear();
        cy.get('#question2').type('blue');
        cy.get('#question2Answer').clear();
        cy.get('#question2Answer').type('green');
        cy.get('#question3').clear();
        cy.get('#question3').type('yellow');
        cy.get('#question3Answer').clear();
        cy.get('#question3Answer').type('red');
        cy.get('.col-sm-8 > .form-fields > .form-fields-submit > :nth-child(2) > .btn').click();
    });
    it("should ensure all edit buttons link back to their respective pages and fields", () => {
        cy.get('.table-review > tbody > :nth-child(2) > .row-edit > .row-edit-btn').click();
        cy.wait(5000);
        cy.get('.form-fields-submit > .btn').click();
        cy.get('.col-md-7 > .form-fields > .form-fields-submit > :nth-child(2) > .btn').click();
        cy.get('.col-sm-8 > .form-fields > .form-fields-submit > :nth-child(2) > .btn').click();
        cy.get('.table-review > tbody > :nth-child(3) > .row-edit > .row-edit-btn').click();
        cy.wait(5000);
        cy.get('.form-fields-submit > .btn').click();
        cy.get('.col-md-7 > .form-fields > .form-fields-submit > :nth-child(2) > .btn').click();
        cy.get('.col-sm-8 > .form-fields > .form-fields-submit > :nth-child(2) > .btn').click();
        cy.get('.table-review > tbody > :nth-child(4) > .row-edit > .row-edit-btn').click();
        cy.wait(5000);
        cy.get('.form-fields-submit > .btn').click();
        cy.get('.col-md-7 > .form-fields > .form-fields-submit > :nth-child(2) > .btn').click();
        cy.get('.col-sm-8 > .form-fields > .form-fields-submit > :nth-child(2) > .btn').click();
        cy.get('.table-review > tbody > :nth-child(5) > .row-edit > .row-edit-btn').click();
        cy.wait(5000);
        cy.get('.form-fields-submit > .btn').click();
        cy.get('.col-md-7 > .form-fields > .form-fields-submit > :nth-child(2) > .btn').click();
        cy.get('.col-sm-8 > .form-fields > .form-fields-submit > :nth-child(2) > .btn').click();
        cy.get('.table-review > tbody > :nth-child(6) > .row-edit > .row-edit-btn').click();
        cy.wait(5000);
        cy.get('.col-md-7 > .form-fields > .form-fields-submit > :nth-child(2) > .btn').click();
        cy.get('.col-sm-8 > .form-fields > .form-fields-submit > :nth-child(2) > .btn').click();
        cy.get('.table-review > tbody > :nth-child(7) > .row-edit > .row-edit-btn').click();
        cy.wait(5000);
        cy.get('.col-md-7 > .form-fields > .form-fields-submit > :nth-child(2) > .btn').click();
        cy.get('.col-sm-8 > .form-fields > .form-fields-submit > :nth-child(2) > .btn').click();
        cy.get('.table-review > tbody > :nth-child(8) > .row-edit > .row-edit-btn').click();
        cy.wait(5000);
        cy.get('.col-md-7 > .form-fields > .form-fields-submit > :nth-child(2) > .btn').click();
        cy.get('.col-sm-8 > .form-fields > .form-fields-submit > :nth-child(2) > .btn').click();
        cy.get('.table-review > tbody > :nth-child(9) > .row-edit > .row-edit-btn').click();
        cy.wait(5000);
        cy.get('.col-md-7 > .form-fields > .form-fields-submit > :nth-child(2) > .btn').click();
        cy.get('.col-sm-8 > .form-fields > .form-fields-submit > :nth-child(2) > .btn').click();
        cy.get('.table-review > tbody > :nth-child(10) > .row-edit > .row-edit-btn').click();
        cy.wait(5000);
        cy.get('.col-md-7 > .form-fields > .form-fields-submit > :nth-child(2) > .btn').click();
        cy.get('.col-sm-8 > .form-fields > .form-fields-submit > :nth-child(2) > .btn').click();
        cy.get('.table-credentials > tbody > :nth-child(3) > .row-edit > .row-edit-btn').click();
        cy.wait(5000);
        cy.get('.col-sm-8 > .form-fields > .form-fields-submit > :nth-child(2) > .btn').click();
        cy.get('.table-credentials > tbody > :nth-child(4) > .row-edit > .row-edit-btn').click();
        cy.wait(5000);
        cy.get('.col-sm-8 > .form-fields > .form-fields-submit > :nth-child(2) > .btn').click();
        cy.get('.table-credentials > tbody > :nth-child(5) > .row-edit > .row-edit-btn').click();
        cy.wait(5000);
        cy.get('.col-sm-8 > .form-fields > .form-fields-submit > :nth-child(2) > .btn').click();
    });
    it('see if agree checkbox works', function() {
        cy.get('.form-fields-agreement > div.checkbox > .checkbox').click();
        cy.get('#agreement').check();
        cy.get('.col-md-9 > .form-fields-submit > :nth-child(2) > .btn').click();
        cy.get(':nth-child(5) > .terms-form-fields > .form-fields > .form-fields-submit > :nth-child(1) > .btn').click();
        cy.get('#agreement').uncheck();
        cy.get('.col-md-9 > .form-fields-submit > :nth-child(2) > .btn').click();
        cy.get(':nth-child(5) > .terms-form-fields > .form-fields > .form-fields-submit > :nth-child(1) > .btn').click();
    });
});
 
describe('Registration Tests - 5th Page', () => {
    before(() => {
        cy.visit('https://jcsdportal.jamstockex.com/Registration');
        cy.get('.entity-type > :nth-child(2)').click();
        cy.get(':nth-child(2) > #IsCompany').check();
        cy.get('#CompanyName').clear('C');
        cy.get('#CompanyName').type('Charles inc');
        cy.get('#title').select('Mr.');
        cy.get('#FirstName').clear('C');
        cy.get('#FirstName').type('Charles');
        cy.get('#MiddleName').type('Jues');
        cy.get('#LastName').type('Doe');
        cy.get('#EmailAddress').clear('c');
        cy.get('#EmailAddress').type('charles@gmail.com');
        cy.get('#EmailAddress').click();
        cy.get('#EmailAddress').clear('charles@gmail.com');
        cy.get('#EmailAddress').type('charles@gmail.com');
        cy.get('#ConfirmEmailAddress').type('charles@gmail.com');
        cy.get('.form-fields-submit > .btn').click();
        cy.get('#permanentAddressStreet').clear('123 Business Street');
        cy.get('#permanentAddressStreet').type('123 Business Street');
        cy.get('#permanentAddressLine1').clear();
        cy.get('#permanentAddressLine1').type('Suite 100');
        cy.get('#permanentAddressCity').clear();
        cy.get('#permanentAddressCity').type('Kingston');
        cy.get('#permanentAddressCountry').select('e7681f0d-7c48-4e43-945b-c33f4e30d1d6');
        cy.get('#permanentAddressProvince').clear();
        cy.get('#permanentAddressProvince').type('St. Andrew');
        cy.get('#permanentAddressPostalCode').clear();
        cy.get('#permanentAddressPostalCode').type('12345');
        cy.get('#mailingAddressStreet').clear();
        cy.get('#mailingAddressStreet').type('456 Mailing Avenue');
        cy.get('#mailingAddressLine1').clear();
        cy.get('#mailingAddressLine1').type('P.O. Box 789');
        cy.get('#mailingAddressCity').clear();
        cy.get('#mailingAddressCity').type('Spanish Town');
        cy.get('#mailingAddressCountry').select('e7681f0d-7c48-4e43-945b-c33f4e30d1d6');
        cy.get('#mailingAddressProvince').clear();
        cy.get('#mailingAddressProvince').type('St. Catherine');
        cy.get('#mailingAddressPostalCode').clear();
        cy.get('#mailingAddressPostalCode').type('67890');
        cy.get('#preferredPhoneCode').clear();
        cy.get('#preferredPhoneCode').type('876');
        cy.get('#dateOfBirthDay').clear();
        cy.get('#dateOfBirthDay').type('15');
        cy.get('#dateOfBirthMonth').clear();
        cy.get('#dateOfBirthMonth').type('06');
        cy.get('#dateOfIncorporationYear').clear();
        cy.get('#dateOfIncorporationYear').type('2000');
        cy.get('#permanentAddressStreet').clear();
        cy.get('#permanentAddressStreet').type('123 Business Street');
        cy.get('#preferredPhoneNumber').clear('5551234');
        cy.get('#preferredPhoneNumber').type('5551234');
        cy.get('#taxInfoNumber').clear('12');
        cy.get('#taxInfoNumber').type('123456789');
        cy.get('.col-md-7 > .form-fields > .form-fields-submit > :nth-child(2) > .btn').click();
        cy.get('#username').clear('C');
        cy.get('#username').type('Charles');
        cy.get('#username').clear('Charlesr');
        cy.get('#username').type('Charlesrix');
        cy.get('#password').click();
        cy.get('ul > :nth-child(5)').click();
        cy.get('ul > :nth-child(5)').click();
        cy.get('ul > :nth-child(5)').click();
        cy.get('ul > :nth-child(5)').click();
        cy.get('ul > :nth-child(5)').click();
        cy.get('#password').clear('Ad123c@S');
        cy.get('#password').type('Ad123c@S');
        cy.get('#passwordConfirm').clear('Ad123c@S');
        cy.get('#passwordConfirm').type('Ad123c@S');
        cy.get('#question1').clear('t');
        cy.get('#question1').type('this');
        cy.get('#question1Answer').clear();
        cy.get('#question1Answer').type('that');
        cy.get('#question2').clear();
        cy.get('#question2').type('blue');
        cy.get('#question2Answer').clear();
        cy.get('#question2Answer').type('green');
        cy.get('#question3').clear();
        cy.get('#question3').type('yellow');
        cy.get('#question3Answer').clear();
        cy.get('#question3Answer').type('red');
        cy.get('.col-sm-8 > .form-fields > .form-fields-submit > :nth-child(2) > .btn').click();
        cy.get('#agreement').check();
        cy.get('.col-md-9 > .form-fields-submit > :nth-child(2) > .btn').click();
 
    });
   it('should scroll the PDF viewer to the bottom and submit', () => {

  cy.get('#pdfFrame', { timeout: 10000 }).should('exist');

  cy.get('#pdfFrame')
    .its('0.contentDocument.body')
    .should('not.be.empty')
    .then(cy.wrap)
    .within(() => {
      // Wait for viewerContainer to load and scroll it
      cy.get('#viewerContainer', { timeout: 10000 })
        .should('exist')
        .scrollTo('bottom', { duration: 1000 });

      // Wait for last page to load (e.g., page 5)
      cy.get('.page[data-page-number="5"][data-loaded="true"]', { timeout: 5000 })
        .should('exist');
    });

  // Now click the "Agree & Submit" button (outside iframe or adjust if inside iframe)
  cy.contains('button', 'Agree & Submit')
    .should('be.visible')
    .and('not.be.disabled')
    .click();
});



   
});


/*describe("Company Registration first step", () => {
    beforeEach(() => {
      // cy.clearCookies();
      // cy.clearLocalStorage();
      cy.visit("https://jcsdportal.jsedevlabs.com/Registration"); // Replace with actual form path
   
    });
      it("shows errors only after attempting submit", () => {
        cy.get('input[name="IsCompany"][value="true"]').check({ force: true });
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
        cy.get('input[name="IsCompany"][value="true"]').check({ force: true });
        cy.get("#EmailAddress").type("user@example.com");
        cy.get("#ConfirmEmailAddress").type("wrong@example.com");
        cy.contains("button", "Continue").click();
 
        cy.get('[data-valmsg-for="ConfirmEmailAddress"]').should(
          "contain",
          "Email addresses do not match"
        );
      });
      it("shows email invalid only after typing", () => {
        cy.get('input[name="IsCompany"][value="true"]').check({ force: true });
        cy.get("#EmailAddress").type("u");
        cy.contains("button", "Continue").click();
 
        cy.get('[data-valmsg-for="EmailAddress"]')
          .find("#EmailAddress-error")
          .should("have.text", "Invalid email format.");
      });
 
      it("accepts matching emails and filled fields", () => {
        cy.get('input[name="IsCompany"][value="true"]').check({ force: true });
        cy.get("#CompanyName").type("Test Company");
        cy.get("#title").select("Mr.");
        cy.get("#FirstName").type("John");
        cy.get("#MiddleName").type("M.");
        cy.get("#LastName").type("Doe");
        cy.get("#EmailAddress").type("john.doe@example.com");
        cy.get("#ConfirmEmailAddress").type("john.doe@example.com");
 
        cy.contains("button", "Continue").click();
 
        // No visible validation errors
        cy.get(".help-inline:visible").should("have.length", 0);
        cy.get("#registrationStep2").should("be.visible");
 
      });
});
    describe("Company Registration second step", () => {
      before(() => {
        // cy.clearCookies();
        // cy.clearLocalStorage();
        cy.visit("https://jcsdportal.jsedevlabs.com/Registration"); // Replace with actual form path
        // Fill and submit first page
        cy.get('input[name="IsCompany"][value="true"]').check({ force: true });
        cy.get("#CompanyName").type("Test Company");
        cy.get("#title").select("Mr.");
        cy.get("#FirstName").type("John");
        cy.get("#MiddleName").type("M.");
        cy.get("#LastName").type("Doe");
        cy.get("#EmailAddress").type("john.doe@example.com");
        cy.get("#ConfirmEmailAddress").type("john.doe@example.com");
        cy.contains("button", "Continue").click();
        cy.get("#registrationStep2").should("be.visible");
       
      });
      it("accepts matching emails and filled fields", () => {
        cy.get("#permanentAddressStreet").clear().type("Spalding P.O");
        cy.get("#permanentAddressLine1").clear().type("Clarendon");
        cy.get("#permanentAddressCity").clear().type("Spalding's");
        cy.get("#permanentAddressCountry").select("Jamaica");
        cy.get("#permanentAddressProvince").clear().type("Clarendon");
        cy.get("#permanentAddressPostalCode").clear().type("JMDCN25");
 
        // Ensure the checkbox for mailing address is checked
        cy.get("#mailAddressSameAsPermanent").check();
 
        // Preferred phone number
        cy.get("#preferredPhoneCode").clear().type("876");
        cy.get("#preferredPhoneNumber").clear().type("9271680");
 
        // Identification Information
        cy.get("#taxInfoNumber").clear().type("123456789");
 
        // Date of Birth
        cy.get("#dateOfBirthDay").clear().type("9");
        cy.get("#dateOfBirthMonth").clear().type("9");
        cy.get("#dateOfIncorporationYear").clear().type("2002");
 
        // Submit form (if needed)
        cy.contains("button", "Continue").click({ force: true });
      })
 
     
        //    it('should scroll the viewer to bottom and then submit', () => {
 
  //     // Scroll to bottom of the PDF viewer
  //     cy.get('#viewerContainer')
  //       .scrollTo('bottom', { duration: 1000 })  // Smooth scroll to bottom
  //       .should('exist');
 
  //     // Optional: Wait for final page(s) to load if needed
  //     cy.get('.page[data-page-number="5"][data-loaded="true"]', { timeout: 5000 }).should('exist');
 
  //     // Click the submit button
  //     cy.contains('button', 'Agree & Submit')
  //     .should('be.visible')
  //     .should('not.be.disabled')  // Ensure it's enabled
  //     .click();
  //   });
    });
 
     describe("Company Registration third step", () => {
      before(() => {
        // cy.clearCookies();
        // cy.clearLocalStorage();
        cy.visit("https://jcsdportal.jsedevlabs.com/Registration"); // Replace with actual form path
        // Fill and submit first page
        cy.get('input[name="IsCompany"][value="true"]').check({ force: true });
        cy.get("#CompanyName").type("Test Company");
        cy.get("#title").select("Mr.");
        cy.get("#FirstName").type("John");
        cy.get("#MiddleName").type("M.");
        cy.get("#LastName").type("Doe");
        cy.get("#EmailAddress").type("john.doe@example.com");
        cy.get("#ConfirmEmailAddress").type("john.doe@example.com");
        cy.contains("button", "Continue").click();
        cy.get("#registrationStep2").should("be.visible");
        cy.get("#permanentAddressStreet").clear().type("Spalding P.O");
        cy.get("#permanentAddressLine1").clear().type("Clarendon");
        cy.get("#permanentAddressCity").clear().type("Spalding's");
        cy.get("#permanentAddressCountry").select("Jamaica");
        cy.get("#permanentAddressProvince").clear().type("Clarendon");
        cy.get("#permanentAddressPostalCode").clear().type("JMDCN25");
 
        // Ensure the checkbox for mailing address is checked
        cy.get("#mailAddressSameAsPermanent").check();
 
        // Preferred phone number
        cy.get("#preferredPhoneCode").clear().type("876");
        cy.get("#preferredPhoneNumber").clear().type("9271680");
 
        // Identification Information
        cy.get("#taxInfoNumber").clear().type("123456789");
 
        // Date of Birth
        cy.get("#dateOfBirthDay").clear().type("9");
        cy.get("#dateOfBirthMonth").clear().type("9");
        cy.get("#dateOfIncorporationYear").clear().type("2002");
 
        // Submit form (if needed)
        cy.get('#registrationStep2 .form-fields-submit-continue').click();
       
       
      });
      it("should show error if security answer is empty when submit button is pressed", () => {
        cy.get('#registrationStep3 .form-fields-submit-continue').click();
        
        cy.get('[data-valmsg-for="Username1"]').should('contain', 'The Username field is required.');
        cy.get('[data-valmsg-for="NewPassword"]').should('contain', 'The Password field is required.');
        cy.get('[data-valmsg-for="PasswordConfirm"]').should('contain', 'The Password Confirm field is required.')
        cy.get('[data-valmsg-for="Question1"]').should('contain', 'The Question 1 field is required.');
        cy.get('[data-valmsg-for="Answer1"]').should('contain', 'The Answer 1 field is required.')
        cy.get('[data-valmsg-for="Question2"]').should('contain', 'The Question 2 field is required.');
        cy.get('[data-valmsg-for="Answer2"]').should('contain', 'The Answer 2 field is required.')
        cy.get('[data-valmsg-for="Question3"]').should('contain', 'The Question 3 field is required.');
        cy.get('[data-valmsg-for="Answer3"]').should('contain', 'The Answer 3 field is required.')

      });


 
    });
 
 */
