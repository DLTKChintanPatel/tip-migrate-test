//OWASP A2-2017 Broken Authentication Security Tests
var loginPage = require('../../page-objects/LoginPage.js');
var topMenu = require('../../page-objects/TopMenu.js');

//TODO Break security tests up into smaller files, then create folders and/or suites categorizing them by OWASP Top Ten (if possible)
describe('Broken Authentication Test', function() {
	beforeEach(function() {
        browser.waitForAngularEnabled(false);
		loginPage.goTo();
	});

    //TODO parameterize this:
    var pages = [
        'wolist',
        'dataManager',
        'chartWizard'/*, Commenting out further pages while refining tests to make it faster.
        'auditprocess/auditlist',
        'correctiveaction/calist',
        'nonconformance/nclist',
        'sourceinspection/sourcelist',
        'suppliermaster/supplierquery',
        'suppliermanagement/letterdistribution',
        'processmonthlyresults/receivingdelivery',
        'suppliermanagement/purchasingdetail/gridview',
        'suppliermanagement/supplierrecovery',
        'suppliermanagement/viewmonthlyresults/suppliergridview',
        'shopfloorexecution/sfelist'*/
    ];

    pages.forEach(function(page) {
        it('redirects to login page when attempting to access main pages in application', function() {
            browser.get(browser.params.baseUrl + browser.params.appUrl + page);
            //Hate having to use browser.sleep, but Firefox was ignoring the browser.wait.then commands and failed no matter how I set them up.
            browser.sleep(500);
            expect(browser.getCurrentUrl()).toEqual(loginPage.url);
            expect(browser.getTitle()).toEqual(loginPage.title);
            /*
            browser.wait(browser.get(browser.params.baseUrl + browser.params.appUrl + page), 5000).then(function() {
                browser.wait(expect(browser.getCurrentUrl()).not.toEqual(browser.params.baseUrl + browser.params.appUrl + page), 5000).then(function() {
                    browser.wait(expect(browser.getCurrentUrl()).toEqual(loginPage.url), 5000).then(function() {
                        expect(browser.getTitle()).toEqual(loginPage.title);
                    });
                });
            });
            */
        });

        it('prevents user from accessing app after logging out', function() {
            loginPage.fullLogin();
            browser.get(browser.params.baseUrl + browser.params.appUrl + page);
            expect(browser.getCurrentUrl()).toEqual(browser.params.baseUrl + browser.params.appUrl + page);
            topMenu.logOut();
            //TODO: I want to get rid of these sleep statements, but haven't found a solution to turning waitForAngularEnabled back on without breaking the tests
            browser.sleep(1000);
            expect(browser.getCurrentUrl()).toEqual(loginPage.url);
            expect(browser.getTitle()).toEqual(loginPage.title);
            browser.get(browser.params.baseUrl + browser.params.appUrl + page);
            browser.sleep(500);
            expect(browser.getCurrentUrl()).toEqual(loginPage.url);
            expect(browser.getTitle()).toEqual(loginPage.title);
        });

/*  Can't get below test to work; it successfully re-opens the forked browser 
    and attempts to go to the given URL, but won't execute the statements after that.
        Try fork.get(fork.params.baseUrl + browser.params.appUrl + page);

        it('should log user out after closing browser window', function() {
            loginPage.fullLogin();
            browser.get(browser.params.baseUrl + browser.params.appUrl + page);
            browser.close();
            var fork = browser.forkNewDriverInstance();
            fork.get(browser.params.baseUrl + browser.params.appUrl + page);
            console.log("Attempted to go to same page in forked browser.");
            expect(fork.getCurrentUrl()).toEqual(loginPage.url);
            expect(fork.getTitle()).toEqual(loginPage.title);
            //fork.close();
        });
        */
    });
});