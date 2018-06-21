//apiTest.js
// var loginPage = require('../../../page-objects/LoginPage.js');
var rest = require('restler');

describe('Login API', function() {
        browser.waitForAngularEnabled(false);
        // var headers = {"Content-Type":"application/json"};
        var apiLogin = {"loginId":browser.params.login.user,"password":browser.params.login.password};
        var apiUrl = browser.params.host + 'TipQAWeb/sm/login';
        // var x = 0;

        // beforeEach(function() {
	// 	loginPage.goTo();
	// });

	it('returns a user JSON data object', function() {
                //This seems to work now, magically...
                rest.putJson(apiUrl, apiLogin).on('success', function(data, response) {
                        console.log("Sent request...");
                        // expect(1).toEqual(2);
                        expect(typeof(data)).toEqual('object');
                        console.log("Data: " + JSON.stringify(data));
                        // console.log("Response: " + JSON.stringify(response));
                        // x++;
                });
                //TODO: Fix. The code above after the complete only runs if it returns an error message, otherwise it skips all of it.
                // expect(x).toEqual(1);

        });
});