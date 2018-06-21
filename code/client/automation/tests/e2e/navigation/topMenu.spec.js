var loginPage = require('../../../page-objects/LoginPage.js');
var topMenu = require('../../../page-objects/TopMenu.js');

describe('Top Menu', function() {
	beforeEach(function() {
		browser.waitForAngularEnabled(false);
        	loginPage.fullLogin();
	});

	it('lets the user log out', function() {
        	topMenu.logOut();
	});
});