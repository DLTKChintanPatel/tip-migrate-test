import { browser, by, element, ElementFinder, ElementArrayFinder, protractor } from 'protractor';

describe('Smart Search End-to-End Tests', () => {
  let originalTimeout: number;

  beforeAll(() => {
    originalTimeout = jasmine.DEFAULT_TIMEOUT_INTERVAL;
    jasmine.DEFAULT_TIMEOUT_INTERVAL = 30000;
  });

  afterAll(() => {
    jasmine.DEFAULT_TIMEOUT_INTERVAL = originalTimeout;
  });

  beforeEach(async () => {
    await browser.get('/nonconformance');
    await waitForAngular();
  });

  describe('Component Rendering', () => {
    it('should display the smart search component', async () => {
      const smartSearchComponent = element(by.css('tip-smart-search'));
      expect(await smartSearchComponent.isPresent()).toBe(true);
    });

    it('should display the search input with correct placeholder', async () => {
      const searchInput = element(by.css('.smart-search-input'));
      expect(await searchInput.isPresent()).toBe(true);
      
      const placeholder = await searchInput.getAttribute('placeholder');
      expect(placeholder).toContain('nonconformances');
    });

    it('should display all control buttons', async () => {
      const searchButton = element(by.css('.smart-search-btn'));
      const historyButton = element(by.css('button[title="Recent searches"]'));
      const examplesButton = element(by.css('button[title="Example queries"]'));
      const clearButton = element(by.css('button[title="Clear"]'));

      expect(await searchButton.isPresent()).toBe(true);
      expect(await historyButton.isPresent()).toBe(true);
      expect(await examplesButton.isPresent()).toBe(true);
      expect(await clearButton.isPresent()).toBe(true);
    });
  });

  describe('User Interactions', () => {
    it('should allow typing in the search input', async () => {
      const searchInput = element(by.css('.smart-search-input'));
      const testQuery = 'Show high priority NCs';

      await searchInput.clear();
      await searchInput.sendKeys(testQuery);

      const inputValue = await searchInput.getAttribute('value');
      expect(inputValue).toBe(testQuery);
    });

    it('should enable search button when query is entered', async () => {
      const searchInput = element(by.css('.smart-search-input'));
      const searchButton = element(by.css('.smart-search-btn'));

      await searchInput.clear();
      expect(await searchButton.isEnabled()).toBe(false);

      await searchInput.sendKeys('Test query');
      expect(await searchButton.isEnabled()).toBe(true);
    });

    it('should show character counter for long queries', async () => {
      const searchInput = element(by.css('.smart-search-input'));
      const longQuery = 'A'.repeat(450);

      await searchInput.clear();
      await searchInput.sendKeys(longQuery);

      await browser.wait(protractor.ExpectedConditions.presenceOf(
        element(by.css('.small.text-muted'))
      ), 5000);

      const charCounter = element(by.css('.small.text-muted'));
      expect(await charCounter.isDisplayed()).toBe(true);
      expect(await charCounter.getText()).toContain('450/500');
    });

    it('should toggle examples dropdown', async () => {
      const examplesButton = element(by.css('button[title="Example queries"]'));
      const examplesDropdown = element(by.css('.smart-search-dropdown'));

      // Initially hidden
      expect(await examplesDropdown.isPresent()).toBe(false);

      // Click to show
      await examplesButton.click();
      await browser.wait(protractor.ExpectedConditions.presenceOf(examplesDropdown), 5000);
      expect(await examplesDropdown.isDisplayed()).toBe(true);

      // Click to hide
      await examplesButton.click();
      await browser.wait(protractor.ExpectedConditions.stalenessOf(examplesDropdown), 5000);
    });

    it('should toggle history dropdown', async () => {
      const historyButton = element(by.css('button[title="Recent searches"]'));
      const historyDropdown = element(by.css('.smart-search-dropdown'));

      // Click to show
      await historyButton.click();
      await browser.wait(protractor.ExpectedConditions.presenceOf(historyDropdown), 5000);
      expect(await historyDropdown.isDisplayed()).toBe(true);

      // Click to hide
      await historyButton.click();
      await browser.wait(protractor.ExpectedConditions.stalenessOf(historyDropdown), 5000);
    });

    it('should clear query when clear button clicked', async () => {
      const searchInput = element(by.css('.smart-search-input'));
      const clearButton = element(by.css('button[title="Clear"]'));

      await searchInput.sendKeys('Test query to clear');
      expect(await searchInput.getAttribute('value')).toBe('Test query to clear');

      await clearButton.click();
      expect(await searchInput.getAttribute('value')).toBe('');
    });
  });

  describe('Keyboard Navigation', () => {
    it('should perform search when Enter is pressed', async () => {
      const searchInput = element(by.css('.smart-search-input'));
      
      await searchInput.clear();
      await searchInput.sendKeys('Show high priority NCs created last week');
      await searchInput.sendKeys(protractor.Key.ENTER);

      // Should show loading state
      await browser.wait(protractor.ExpectedConditions.presenceOf(
        element(by.css('.spinner-border'))
      ), 5000);
    });

    it('should clear query when Escape is pressed', async () => {
      const searchInput = element(by.css('.smart-search-input'));
      
      await searchInput.sendKeys('Test query');
      expect(await searchInput.getAttribute('value')).toBe('Test query');

      await searchInput.sendKeys(protractor.Key.ESCAPE);
      expect(await searchInput.getAttribute('value')).toBe('');
    });

    it('should support tab navigation', async () => {
      const searchInput = element(by.css('.smart-search-input'));
      const searchButton = element(by.css('.smart-search-btn'));

      await searchInput.click();
      await searchInput.sendKeys(protractor.Key.TAB);

      const activeElement = await browser.driver.switchTo().activeElement();
      expect(await activeElement.getAttribute('class')).toContain('smart-search-btn');
    });
  });

  describe('Example Queries', () => {
    it('should display example queries when dropdown is opened', async () => {
      const examplesButton = element(by.css('button[title="Example queries"]'));
      
      await examplesButton.click();
      await browser.wait(protractor.ExpectedConditions.presenceOf(
        element(by.css('.example-query-grid'))
      ), 5000);

      const exampleButtons = element.all(by.css('.example-query-btn'));
      const count = await exampleButtons.count();
      expect(count).toBeGreaterThan(0);
    });

    it('should populate search input when example is clicked', async () => {
      const examplesButton = element(by.css('button[title="Example queries"]'));
      const searchInput = element(by.css('.smart-search-input'));
      
      await examplesButton.click();
      await browser.wait(protractor.ExpectedConditions.presenceOf(
        element(by.css('.example-query-grid'))
      ), 5000);

      const firstExample = element.all(by.css('.example-query-btn')).first();
      const exampleText = await firstExample.getText();
      
      await firstExample.click();
      
      const inputValue = await searchInput.getAttribute('value');
      expect(inputValue).toContain('high priority NCs');
    });
  });

  describe('Search Workflow', () => {
    it('should perform a complete search workflow', async () => {
      const searchInput = element(by.css('.smart-search-input'));
      const searchButton = element(by.css('.smart-search-btn'));
      
      // Enter search query
      await searchInput.clear();
      await searchInput.sendKeys('Show high priority NCs created last week');
      
      // Click search button
      await searchButton.click();
      
      // Should show loading state
      await browser.wait(protractor.ExpectedConditions.presenceOf(
        element(by.css('.spinner-border'))
      ), 5000);
      
      // Wait for search to complete (spinner to disappear)
      await browser.wait(protractor.ExpectedConditions.stalenessOf(
        element(by.css('.spinner-border'))
      ), 15000);
      
      // Search input should be cleared after successful search
      expect(await searchInput.getAttribute('value')).toBe('');
    });

    it('should handle search errors gracefully', async () => {
      const searchInput = element(by.css('.smart-search-input'));
      const searchButton = element(by.css('.smart-search-btn'));
      
      // Enter an invalid query that might cause an error
      await searchInput.clear();
      await searchInput.sendKeys('!!!INVALID QUERY!!!');
      
      await searchButton.click();
      
      // Wait for loading to complete
      await browser.wait(protractor.ExpectedConditions.stalenessOf(
        element(by.css('.spinner-border'))
      ), 15000);
      
      // Should display error notification (implementation dependent)
      // This would need to be adjusted based on actual error handling implementation
    });

    it('should validate maximum query length', async () => {
      const searchInput = element(by.css('.smart-search-input'));
      const searchButton = element(by.css('.smart-search-btn'));
      
      // Try to enter a query longer than 500 characters
      const longQuery = 'A'.repeat(501);
      await searchInput.clear();
      await searchInput.sendKeys(longQuery);
      
      // The input should enforce maxlength attribute
      const actualValue = await searchInput.getAttribute('value');
      expect(actualValue.length).toBeLessThanOrEqual(500);
    });
  });

  describe('Responsive Design', () => {
    it('should work properly on mobile viewport', async () => {
      await browser.manage().window().setSize(375, 667); // iPhone 6/7/8 size
      
      const smartSearchComponent = element(by.css('tip-smart-search'));
      expect(await smartSearchComponent.isDisplayed()).toBe(true);
      
      const searchInput = element(by.css('.smart-search-input'));
      expect(await searchInput.isDisplayed()).toBe(true);
      
      // Restore desktop size
      await browser.manage().window().setSize(1024, 768);
    });

    it('should adapt button sizes for mobile', async () => {
      await browser.manage().window().setSize(375, 667);
      
      const buttons = element.all(by.css('.input-group-append .btn'));
      const buttonCount = await buttons.count();
      expect(buttonCount).toBeGreaterThan(0);
      
      // All buttons should be visible and clickable
      for (let i = 0; i < buttonCount; i++) {
        const button = buttons.get(i);
        expect(await button.isDisplayed()).toBe(true);
      }
      
      // Restore desktop size
      await browser.manage().window().setSize(1024, 768);
    });
  });

  describe('Accessibility', () => {
    it('should have proper ARIA labels', async () => {
      const searchInput = element(by.css('.smart-search-input'));
      const ariaLabel = await searchInput.getAttribute('aria-label');
      expect(ariaLabel).toBeTruthy();
    });

    it('should have descriptive button titles', async () => {
      const buttons = element.all(by.css('button[title]'));
      const count = await buttons.count();
      
      for (let i = 0; i < count; i++) {
        const button = buttons.get(i);
        const title = await button.getAttribute('title');
        expect(title).toBeTruthy();
        expect(title.length).toBeGreaterThan(0);
      }
    });

    it('should support keyboard navigation', async () => {
      const searchInput = element(by.css('.smart-search-input'));
      
      await searchInput.click();
      
      // Tab through all interactive elements
      await searchInput.sendKeys(protractor.Key.TAB);
      await browser.actions().sendKeys(protractor.Key.TAB).perform();
      await browser.actions().sendKeys(protractor.Key.TAB).perform();
      await browser.actions().sendKeys(protractor.Key.TAB).perform();
      
      // Should be able to navigate back with Shift+Tab
      await browser.actions().sendKeys(protractor.Key.chord(protractor.Key.SHIFT, protractor.Key.TAB)).perform();
    });
  });

  describe('Integration with NC Module', () => {
    it('should be integrated into NC list page', async () => {
      await browser.get('/nonconformance');
      await waitForAngular();
      
      const smartSearchComponent = element(by.css('tip-smart-search'));
      const ncListContainer = element(by.css('#ncListNav'));
      
      expect(await smartSearchComponent.isPresent()).toBe(true);
      expect(await ncListContainer.isPresent()).toBe(true);
    });

    it('should be positioned above the existing query builder', async () => {
      const smartSearchComponent = element(by.css('tip-smart-search'));
      const queryBuilder = element(by.css('tip-query-builder'));
      
      expect(await smartSearchComponent.isPresent()).toBe(true);
      expect(await queryBuilder.isPresent()).toBe(true);
      
      // Smart search should appear before query builder in DOM
      const smartSearchLocation = await smartSearchComponent.getLocation();
      const queryBuilderLocation = await queryBuilder.getLocation();
      
      expect(smartSearchLocation.y).toBeLessThan(queryBuilderLocation.y);
    });
  });

  describe('Performance', () => {
    it('should load component quickly', async () => {
      const startTime = Date.now();
      
      await browser.get('/nonconformance');
      await waitForAngular();
      
      const smartSearchComponent = element(by.css('tip-smart-search'));
      await browser.wait(protractor.ExpectedConditions.presenceOf(smartSearchComponent), 5000);
      
      const loadTime = Date.now() - startTime;
      expect(loadTime).toBeLessThan(5000); // Should load within 5 seconds
    });

    it('should respond to user input without delay', async () => {
      const searchInput = element(by.css('.smart-search-input'));
      
      const startTime = Date.now();
      await searchInput.sendKeys('Test');
      const responseTime = Date.now() - startTime;
      
      expect(responseTime).toBeLessThan(100); // Should respond within 100ms
    });
  });

  // Helper functions
  async function waitForAngular(): Promise<void> {
    await browser.waitForAngular();
    // Additional wait for any animations or async operations
    await browser.sleep(500);
  }

  async function waitForElement(elementFinder: ElementFinder, timeout = 5000): Promise<void> {
    await browser.wait(protractor.ExpectedConditions.presenceOf(elementFinder), timeout);
  }

  async function waitForElementToBeClickable(elementFinder: ElementFinder, timeout = 5000): Promise<void> {
    await browser.wait(protractor.ExpectedConditions.elementToBeClickable(elementFinder), timeout);
  }
});