const questions = [
  "How do I play Sudoku VS?",
  "What is the objective of the game?",
  "How do I enter a number in a cell?",
  "What are the rules of Sudoku?",
  "What do the pencil marks mean?",
  "How do I use pencil mode?",
  "Can I erase a number I placed?",
  "What’s the difference between classic and versus mode?",
  "How do I know when I’ve made a mistake?",
  "Does the game auto-check mistakes?",
  "Can I turn off mistake checking?",
  "What happens if I fill in the wrong number?",
  "How do I win in versus mode?",
  "What do the colored cells mean in VS mode?",
  "Is there a timer in the game?",
  "Can I pause a game?",
  "Can I save and resume later?",
  "How does the versus mode work?",
  "How are opponents selected?",
  "Can I play with friends?",
  "How is scoring calculated in versus?",
  "Is there a ranking or leaderboard?",
  "Can I rematch the same opponent?",
  "How do I chat with opponents?",
  "Is there a penalty for quitting a match early?",
  "What difficulty levels are available?",
  "How is difficulty determined?",
  "Are puzzles randomly generated?",
  "Do puzzles repeat?",
  "What is the hardest level?",
  "How can I unlock harder levels?",
  "Are the puzzles solvable without guessing?",
  "What are hints and how do I use them?",
  "Do hints reduce my score?",
  "What’s the limit for hints?",
  "What is auto-fill notes?",
  "How do I undo a move?",
  "How many undos do I get?",
  "Is there a redo button?",
  "What’s the hint cooldown time?",
  "Can I change the board theme?",
  "Are there sound effects?",
  "The app crashed—what do I do?",
  "The game is lagging—how can I fix it?",
  "I can't log in—what should I do?",
  "Why can't I connect to a match?",
  "I lost my progress—can I recover it?",
  "The app won’t open after update—help!",
  "How do I report a bug?",
  "Is Sudoku VS available on iOS?",
  "What are the minimum device requirements?",
  "Do I need an account to play?",
  "How do I create an account?",
  "Can I sign in with Google?",
  "How do I reset my password?",
  "Can I delete my account?",
  "Does the game save my progress online?",
  "Is my data synced between devices?",
  "Can I play offline?",
  "How do I change my username?",
  "Is the game free?",
  "Are there in-app purchases?",
  "What do I get with premium?",
  "Are there ads?",
  "How do I remove ads?",
  "Do I earn rewards for winning matches?",
  "What are coins/points used for?",
  "Can I watch ads for hints or bonuses?",
  "What’s the best strategy for beginners?",
  "How can I avoid making mistakes?",
  "How do I solve harder puzzles?",
  "Should I use notes or go straight in?",
  "How do I spot hidden singles?",
  "What’s an X-Wing technique?",
  "How can I improve my speed?",
  "How do I train for versus mode?",
  "How do I know which number to place first?",
  "Are there daily challenges?",
  "What are streaks?",
  "How do I earn badges?",
  "Can I view my stats?",
  "Is there a leaderboard?",
  "How do rankings work?",
  "Are there seasonal competitions?",
  "Can I change the theme?",
  "Is dark mode available?",
  "Can I customize controls?",
  "Can I turn off sounds or music?",
  "Can I adjust game speed?",
  "How do I reset the game to default settings?",
  "Is there a tutorial for beginners?",
  "Can I watch a sample game?",
  "What do the symbols/icons mean?",
  "How do I learn advanced solving techniques?",
  "Can I join a Sudoku VS community?",
  "How do I send feedback to the developers?",
  "Is there a Discord or forum?",
  "Where can I find patch notes or updates?",
  "What can this bot do?",
  "Can you show me how to play?",
  "Can you solve this Sudoku for me?",
  "Why did I lose my last match?",
  "Can you explain this strategy I used?",
  "How did my opponent win?",
  "What should I do in this situation?",
  "Are there any cheats or hacks?",
  "Can you give me a daily challenge?"
];

describe('Sudoku VS Bot Knowledge Test', { testIsolation: false }, () => {
  before(() => {
    cy.visit('https://localhost:44369/');
    cy.get('[data-testid="open-chat"]').click();
  });

  questions.forEach((question, index) => {
    it(`Q${index + 1}: "${question}"`, () => {
      cy.get('[data-testid="chat-response"]').then(($responsesBefore) => {
        const responseCountBefore = $responsesBefore.length;

        cy.get('[data-testid="chat-textarea"]').clear().type(question);
        cy.get('[data-testid="send-button"]').click();

        cy.get('[data-testid="chat-response"]', { timeout: 10000 })
          .should(($el) => {
            expect($el.length).to.not.equal(responseCountBefore);
          });

        cy.get('[data-testid="chat-response"]')
          .last()
          .should(($el) => {
            const text = $el.text().toLowerCase();
            expect(text).not.to.include("i'm not sure about that, but this information might help:");
          });
      });
    });
  });
});
