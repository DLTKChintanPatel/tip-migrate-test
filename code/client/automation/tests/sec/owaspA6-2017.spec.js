//OWASP A6-2017 Security Misconfiguration Tests
var loginPage = require('../../page-objects/LoginPage.js');
var topMenu = require('../../page-objects/TopMenu.js');

describe('OWASP-A6-2017 - Security Misconfiguration Tests', function() {
	beforeEach(function() {
        browser.waitForAngularEnabled(false);
		loginPage.fullLogin();
	});

    var redirectUrl = 'index.spa.html#!/';
    //TODO parameterize this and use page objects instead?
    var pages = [
        'wolist',
        'dataManager',
        'chartWizard',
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
        'shopfloorexecution/sfelist'
    ];

    pages.forEach(function(page) {
        it('should redirect to generic app URL when attempting to access invalid URLs within the app', function() {
            var fullUrl = browser.params.baseUrl + browser.params.appUrl + page;
            browser.get(fullUrl);
            //Hate having to use browser.sleep, but Firefox was ignoring the browser.wait.then commands and failed no matter how I set them up.
            browser.sleep(500);
            //expect(browser.getCurrentUrl()).toEqual(browser.params.baseUrl + browser.params.appUrl + page);
            var modUrl = (browser.params.appURL+page).substr(0, fullUrl.lastIndexOf("/"));
            console.log("Modified URL: " + modUrl);
            while((modUrl.match(/\//g)||[]).length > 2) {
                browser.get(browser.params.baseUrl + modUrl + '/');
                browser.sleep(100);
                expect(browser.getCurrentUrl()).toEqual(browser.params.baseUrl + redirectUrl);
                modUrl = modUrl.substr(0, modUrl.lastIndexOf("/"));
                console.log("Modified URL: " + modUrl);
            };
        });
    });
});