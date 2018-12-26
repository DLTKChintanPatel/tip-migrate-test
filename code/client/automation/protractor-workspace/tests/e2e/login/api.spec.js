//apiTest.js
var rest = require('restler');

describe('Login API', function() {
        browser.waitForAngularEnabled(false);
        // var headers = {"Content-Type":"application/json"};
        var apiLogin = {"loginId":browser.params.login.user,"password":browser.params.login.password};
        var apiUrl = browser.params.host + 'TipQAWeb/sm/login';

	it('returns a user JSON data object', function() {
                rest.putJson(apiUrl, apiLogin).on('success', function(data, response) {
                        console.log("Sent request...");
                        expect(typeof(data)).toEqual('object');
                        console.log("JSON User Object from API Call: " + JSON.stringify(data));
                        //Only need below line for debugging purposes in case the API call doesn't return the data object as expected:
                        // console.log("Response: " + JSON.stringify(response));
                });

        });
});