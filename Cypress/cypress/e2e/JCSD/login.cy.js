describe('JCSD Login Tests', () => {
 
  beforeEach(() => {
    // Visit before each test to reset form state
    cy.visit('https://jcsdportal.jsedevlabs.com/Login?ReturnUrl=%2fCustomer%2fHome/');
  });
 
    it('should show required field errors when fields are empty', () => {
    cy.get('button.login-btn').click();5
 
    cy.get('[data-valmsg-for="Username"]').should('contain', 'Please specify your username');
    cy.get('[data-valmsg-for="Password"]').should('contain', 'Please specify your password');
    });
 
  it('should show error for invalid credentials', () => {
    cy.get('input#Username').type('wronguser');
    cy.get('input#Password').type('wrongpass');
    cy.get('button.login-btn').click();
 
    cy.get('h4.main-alert-header')
      .should('contain', 'Invalid Username/Password Entered!!')
      .and('contain', 'Your account will be locked if you enter your Password incorrectly 3 times.');
  });
   it('should login successfully with valid credentials', () => {
    cy.get('input#Username').type('JonnyBoy');      
    cy.get('input#Password').type('Ad123c@S');      
    cy.contains('button', 'SIGN IN').click();
 
    // Optional: verify successful login
    // cy.url().should('include', '/Customer/Home');
    // cy.contains('Welcome').should('exist'); // Adjust to match real post-login element
  });
 
  it('should mask the password input', () => {
  cy.get('input#Password').should('have.attr', 'type', 'password');
});
 
  it('should toggle password visibility when eye icon is clicked', () => {
    cy.get('input#Password').type('Ad123c@S');
    cy.get('input#Password').should('have.attr', 'type', 'password');
 
    cy.get('.fa-eye-slash').click();
 
    cy.get('.fa-eye').click();  
    cy.get('input#Password').should('have.attr', 'type', 'password');
  });
 
  describe('JCSD Security Question Tests', () => {
    // Perform login before testing security question
    beforeEach(() => {
      cy.visit('https://jcsdportal.jsedevlabs.com/Login?ReturnUrl=%2fCustomer%2fHome/');
      cy.get('input#Username').type('JonnyBoy');
      cy.get('input#Password').type('Ad123c@S');
      cy.contains('button', 'SIGN IN').click();
 
      cy.get('#Answer').should('be.visible');
    });
 
    it('should show error if security answer is empty when submit button is pressed', () => {
      cy.get('button.btn-success').click();
      cy.get('[data-valmsg-for="Answer"]').should(
        'contain',
        'Please specify the answer to your security question'
      );
    });
 
     it('should show error when incorrect security answer is given', () => {
    cy.get('input#Question').invoke('val').then((question) => {
 
      const correctAnswers = {
        'what': 'that',
        'mat': 'bat',
        'cat': 'rat'
      };
      const incorrectAnswer = correctAnswers[question] + 'Wrong';
      cy.get('input#Answer').clear().type(incorrectAnswer);
 
      cy.get('button.btn-success').click();
 
      cy.get('h4.main-alert-header')
        .should('contain', 'Invalid Security Answer Entered!!')
        .and('contain', 'Your account will be locked if you enter your Security Answer incorrectly 3 times.');
    });
  });
});
 
});
 
 

 