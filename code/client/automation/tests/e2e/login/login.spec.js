var loginPage = require('../../../page-objects/LoginPage.js');
var sideMenu = require('../../../page-objects/SideMenu.js');
var topMenu = require('../../../page-objects/TopMenu.js');

describe('Login Page', function() {
	beforeEach(function() {
		browser.waitForAngularEnabled(false);
		loginPage.goTo();
	});

	it('has a title', function() {
		expect(browser.getTitle()).toEqual(loginPage.title);
	});

	it('has a usable login field', function() {
		expect(loginPage.usernameField.getAttribute('placeholder')).toEqual(loginPage.usernameFieldPlaceholder);
		loginPage.enterUsername(browser.params.login.user);
		expect(loginPage.usernameField.getAttribute('value')).toEqual(browser.params.login.user);
	});

	it('has a usable password field', function() {
		expect(loginPage.passwordField.getAttribute('placeholder')).toEqual(loginPage.passwordFieldPlaceholder);
		loginPage.enterPassword(browser.params.login.password);
		expect(loginPage.passwordField.getAttribute('value')).toEqual(browser.params.login.password);
	});

	it('has a usable login button', function() {
		loginPage.enterUsername(browser.params.login.user);
		loginPage.enterPassword(browser.params.login.password);
		expect(loginPage.loginButton.getText()).toEqual(loginPage.loginButtonText);
		loginPage.login();
		browser.ignoreSynchronization = false;
		browser.waitForAngularEnabled(true);
		//TODO Replace the hardcoded values below with mainPage objects
		expect(sideMenu.scope.isPresent()).toBeTruthy();
		expect(topMenu.scope.isPresent()).toBeTruthy();
		expect(browser.getCurrentUrl()).not.toEqual(loginPage.url);
		expect(browser.getTitle()).toEqual(browser.params.appTitle);
	});
});