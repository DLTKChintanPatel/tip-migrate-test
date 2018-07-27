var loginPage = requirePO('LoginPage');
var topMenu = requirePO('TopMenu');

describe('Top Menu', function() {
	beforeEach(function() {
		browser.waitForAngularEnabled(false);
        	loginPage.fullLogin();
	});

	it('lets the user log out', function() {
        	topMenu.logOut();
	});
});