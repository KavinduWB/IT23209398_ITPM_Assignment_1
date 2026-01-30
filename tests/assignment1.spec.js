// @ts-check
const { test, expect } = require('@playwright/test');

// ---------------------------------------------------------
// TEST DATA: 35 Total Scenarios
// ---------------------------------------------------------
const testCases = [
  // --- POSITIVE SCENARIOS (24 Required) ---
  
  // 1. Simple Sentence
  { id: 'Pos_Fun_01', description: 'Simple sentence', input: 'mama gedhara yanavaa.', expected: 'මම ගෙදර යනවා.' },
  // 2. Greeting
  { id: 'Pos_Fun_02', description: 'Greeting', input: 'suba udhaeesanak!', expected: 'සුබ උදෑසනක්!' },
  // 3. Compound Sentence
  { id: 'Pos_Fun_03', description: 'Compound sentence', input: 'mama gedhara yanavaa, eth vahinavaa.', expected: 'මම ගෙදර යනවා, එත් වහිනවා.' },
  // 4. Complex Sentence (Condition)
  { id: 'Pos_Fun_04', description: 'Complex sentence', input: 'oya enavaanam mama innavaa.', expected: 'ඔය එනවානම් මම ඉන්නවා.' },
  // 5. Question (Interrogative)
  { id: 'Pos_Fun_05', description: 'Question', input: 'oyaa kohedha yanne?', expected: 'ඔයා කොහෙද යන්නේ?' },
  // 6. Command (Imperative)
  { id: 'Pos_Fun_06', description: 'Command', input: 'methana inna.', expected: 'මෙතන ඉන්න.' },
  // 7. Negative Form
  { id: 'Pos_Fun_07', description: 'Negative form', input: 'mama eka karanne nae.', expected: 'මම එක කරන්නේ නෑ.' },
  // 8. Polite Request
  { id: 'Pos_Fun_08', description: 'Polite request', input: 'karuNaakaralaa balanna.', expected: 'කරුණාකරලා බලන්න.' },
  // 9. Informal/Slang
  { id: 'Pos_Fun_09', description: 'Informal phrase', input: 'ooka dhiyan.', expected: 'ඕක දියන්.' },
  // 10. Common Expression
  { id: 'Pos_Fun_10', description: 'Common expression', input: 'mata nidhimathayi.', expected: 'මට නිදිමතයි.' },
  // 11. Multi-word phrase
  { id: 'Pos_Fun_11', description: 'Phrase pattern', input: 'poddak inna.', expected: 'පොඩ්ඩක් ඉන්න.' },
  // 12. Spacing Check
  { id: 'Pos_Fun_12', description: 'Proper spacing', input: 'mama gedhara.', expected: 'මම ගෙදර.' },
  // 13. Past Tense
  { id: 'Pos_Fun_13', description: 'Past tense', input: 'api iiyee giyaa.', expected: 'අපි ඊයේ ගියා.' },
  // 14. Future Tense
  { id: 'Pos_Fun_14', description: 'Future tense', input: 'mama heta enavaa.', expected: 'මම හෙට එනවා.' },
  // 15. Plural
  { id: 'Pos_Fun_15', description: 'Plural form', input: 'api yamu.', expected: 'අපි යමු.' },
  // 16. Mixed English (Technical)
  { id: 'Pos_Fun_16', description: 'English technical term', input: 'Zoom meeting ekak.', expected: 'Zoom meeting එකක්.' },
  // 17. Mixed English (Place)
  { id: 'Pos_Fun_17', description: 'English place name', input: 'api Kandy yamu.', expected: 'අපි Kandy යමු.' },
  // 18. Abbreviation
  { id: 'Pos_Fun_18', description: 'Abbreviation', input: 'ID eka dhenna.', expected: 'ID එක දෙන්න.' },
  // 19. Currency
  { id: 'Pos_Fun_19', description: 'Currency format', input: 'mata Rs. 5000 oone.', expected: 'මට Rs. 5000 ඕනේ.' },
  // 20. Date Format
  { id: 'Pos_Fun_20', description: 'Date format', input: '2026-01-30', expected: '2026-01-30' },
  // 21. Time Format
  { id: 'Pos_Fun_21', description: 'Time format', input: '10.30 AM', expected: '10.30 AM' },
  // 22. Line Breaks (Medium Input)
  { id: 'Pos_Fun_22', description: 'Multi-line input', input: 'mama yanavaa\noyaa enavaa.', expected: 'මම යනවා' }, 
  // 23. Special Characters
  { id: 'Pos_Fun_23', description: 'Punctuation marks', input: 'hari! mokada? (na)', expected: 'හරි! මොකද? (න)' },
  
  // 24. LONG INPUT (L >= 300 chars)
  { 
    id: 'Pos_Fun_24', 
    description: 'Long Paragraph (L)', 
    input: 'dhitvaa suLi kuNaatuva samaGa aethi vuu gQQvathura saha naayayaeem heethuven maarga sQQvarDhana aDhikaariya sathu maarga kotas 430k vinaashayata pathva aethi athara, ehi samastha dhiga pramaaNaya kiloomiitar 300k pamaNa vana bava pravaahana amaathya bimal rathnaayaka saDHahan kaLeeya.', 
    expected: 'දිත්ව සුළි කුණාටුව සමග ඇති වූ ගංවතුර සහ නායයෑම් හේතුවෙන් මාර්ග සංවර්ධන අධිකාරිය සතු මාර්ග කොටස් 430ක් විනාශයට පත්ව ඇති අතර, එහි සමස්ත දිග ප්‍රමාණය කිලෝමීටර් 300ක් පමණ වන බව ප්‍රවාහන අමාත්‍ය බිමල් රත්නායක සඳහන් කළේය.' 
  },

  // --- NEGATIVE SCENARIOS (10 Required) ---
  
  // 25. Missing Spaces
  { id: 'Neg_Fun_01', description: 'Missing spaces', input: 'mamagedharayanavaa', expected: 'මමගෙදරයනවා' },
  // 26. Typos
  { id: 'Neg_Fun_02', description: 'Typos in input', input: 'maama gedharra yannava.', expected: 'මාම ගෙදර යන්නව.' },
  // 27. Chat Shorthand
  { id: 'Neg_Fun_03', description: 'Chat shorthand', input: 'Thx machan', expected: 'Thx මචන්' }, 
  // 28. URL Handling
  { id: 'Neg_Fun_04', description: 'URL input', input: 'www.google.com', expected: 'www.google.com' },
  // 29. Email Handling
  { id: 'Neg_Fun_05', description: 'Email input', input: 'test@gmail.com', expected: 'test@gmail.com' },
  // 30. All Caps
  { id: 'Neg_Fun_06', description: 'All caps input', input: 'MAMA YANAVAA', expected: 'මම යනවා' },
  // 31. Mixed Numbers/Text
  { id: 'Neg_Fun_07', description: 'Mixed alpha-numeric', input: 'g1h1n', expected: 'g1h1n' }, 
  // 32. Symbols Only
  { id: 'Neg_Fun_08', description: 'Symbols only', input: '#$%^&*', expected: '#$%^&*' },
  // 33. Repeated Dots
  { id: 'Neg_Fun_09', description: 'Excessive punctuation', input: 'mama.........', expected: 'මම.........' },
  // 34. Long Nonsense (Stress)
  { id: 'Neg_Fun_10', description: 'Long nonsense string', input: 'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa', expected: 'ආආආ' } 
];

test.describe('IT3040 Assignment 1 - SwiftTranslator Automation', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
  });

  // FUNCTIONAL TESTS LOOP
  for (const data of testCases) {
    test(`${data.id}: ${data.description}`, async ({ page }) => {
      // 1. SELECTOR: Use the Role Locator you found
      const inputLocator = page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' });
      
      // 2. OUTPUT SELECTOR: Check Body text (Robust method)
      const outputLocator = page.locator('body'); 

      // 3. INTERACTION
      await inputLocator.click();
      await inputLocator.clear();
      await inputLocator.fill(data.input);
      
      // 4. WAIT (3 seconds for slower connections)
      await page.waitForTimeout(3000);

      // 5. ASSERTION
      await expect(outputLocator).toContainText(data.expected);
    });
  }

  // --- UI TEST SCENARIO (1 Required) ---
  test('Pos_UI_01: Real-time output update behavior', async ({ page }) => {
    const inputLocator = page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' });
    const outputLocator = page.locator('body');

    await inputLocator.pressSequentially('mama ', { delay: 100 });
    await expect(outputLocator).toContainText('මම');
    
    await inputLocator.fill('mama yanavaa');
    await page.waitForTimeout(1000);
    await expect(outputLocator).toContainText('මම යනවා');
  });

});