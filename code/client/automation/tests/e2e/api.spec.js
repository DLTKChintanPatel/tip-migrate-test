//apiTest.js
var loginPage = require('../../page-objects/LoginPage.js');
var unirest = require('unirest');
var rest = require('restler');

describe('Login API', function() {
        browser.waitForAngularEnabled(false);
        var user = "admin";
        var password = "admin";
        var apiLogin = {"loginId":user,"password":password};
/*         var pmrRequest = {
                "loginId": "admin",
                "password": "admin",
                "businessUnit": "ORA",
                "ratingBySupplier": true,
                "ratingByPartNumber": false,
                "ratingByCommodityCode": false,
                "supplier": "1013",
                "siteCode": "",
                "partNumber": "",
                "commodityCode": "",
                "printGroup": "",
                "ratingMonth": 4,
                "ratingYear": 2018,
                "fromDate": "4/1/2018",
                "toDate": "5/1/2019",
                "processType": "UI",
                "debugMode": false
        }; */

        beforeEach(function() {
		loginPage.goTo();
	});

	it('returns a user JSON data object', function() {
                rest.putJson('http://10.0.1.197:8080/TipQAWebSQM/sm/login', apiLogin).on('complete', function(data, response) {
                        console.log("Data: " + JSON.stringify(data));
                        //console.log("Response: " + JSON.stringify(response));
                });
        });

/*         it('returns Process Monthly Results info in a JSON', function() {
                // //need to grab session cookie from login request and pass it with PMR request
                // rest.putJson('http://10.0.1.187:8080/TipQAWebSQM/sm/login', apiLogin).on('complete', function(data, response) {
                //         console.log("Response: " + JSON.stringify(response));
                //         // rest.putJson('http://10.0.1.187:8080/TipQAWebSQM/SupplierPerformance/calculateSupplierRating', pmrRequest).on('complete', function(data, response) {
                //         //         console.log("PMR Response: " + JSON.stringify(data));
                //         // });
                // });

                //trying with Unirest instead
                //var CookieJar = unirest.jar();

                unirest.put('http://10.0.1.187:8080/TipQAWebSQM/sm/login')
                .headers({'Accept': 'application/json', 'Content-Type': 'application/json'})
                .send(apiLogin)
                .end(function (response) {
                  console.log(response.cookies);
                  var jSession = response.
                  unirest.put('http://10.0.1.187:8080/TipQAWebSQM/SupplierPerformance/calculateSupplierRating')
                  .headers({'Accept': 'application/json', 'Content-Type': 'application/json', 'Cookie': response.cookies})
                  .type('json')
                  .send(pmrRequest)
                  .end(function(pmrResponse) {
                        console.log(pmrResponse.body);
                  });
                  //console.log(response.body);
                });



                // var Request = unirest.put('http://10.0.1.187:8080/TipQAWebSQM/sm/login');
                // Request.jar(true);

                // unirest
                // .post('http://10.0.1.187:8080/TipQAWebSQM/SupplierPerformance/calculateSupplierRating')
                // .type('json')
                // .send(pmrRequest)
                // .end(function (response) {
                // console.log(response.body);
                // });
        }); */
});