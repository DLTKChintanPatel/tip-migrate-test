var c = require('../tools/CommonTools.js');

var LoginPage = function () {
    var self = this;
    self.name = 'LoginPage';
    self.url = browser.params.baseUrl + 'login.html';
    self.homeUrl = browser.params.baseUrl + browser.params.appUrl + 'wolist';
    self.usernameField = $('#loginid');
    self.passwordField = $('#pwd');
    self.loginButton = $('#login');
    self.title = 'TIPSQM Login';
    self.loginButtonText = 'Sign In';
    self.usernameFieldPlaceholder = 'Login Id';
    self.passwordFieldPlaceholder = 'Password';

    self.goTo = function() {
        browser.get(self.url);
    };

    self.enterUsername = function(userId) {
        //Normally you would do .click().clear().sendKeys() but since the login page is non-Angular, and since we disable browser.waitForAngular()
        //  before loading the Login page, chaining those actionas causes the Angular sync error
        self.usernameField.sendKeys(userId);
    };

    self.enterPassword = function(password) {
        //Normally you would do .click().clear().sendKeys() but since the login page is non-Angular, and since we disable browser.waitForAngular()
        //  before loading the Login page, chaining those actionas causes the Angular sync error
        self.passwordField.sendKeys(password);
    };

    self.fullLogin = function(user,password) {
        // browser.waitForAngularEnabled(false);

        if(browser.getCurrentUrl() != (self.url)) {
            self.goTo();
        }
        
        if(user==null) {
            self.enterUsername(browser.params.login.user);
        } else {
            self.enterUsername(user);
        }

        if(password==null) {
            self.enterPassword(browser.params.login.password);
        } else {
            self.enterPassword(password);
        }

        self.login();
    };

    self.login = function() {
        self.loginButton.click();
    
        // var expectedUrl = browser.params.baseUrl + 'index.spa.html#!/app/auditprocess/auditlist';
		var timeout = 120000;

        //TODO Refactor below code to work with IE

        /*Special function below pulled from https://github.com/angular/protractor/issues/2643 created by https://github.com/tassoevan
        Must leave this in for the main page to actually load and not get the Protractor error about not finding angular on the page.
        NOTE: Doesn't seem to work in Internet Explorer */
        
        // (function (expectedUrl, timeout) {
        //     var loaded = false;
        
        //     browser.wait(function () {
        //         //The browser.executeScript below doesn't seem to work in IE
        //         browser.executeScript(function () {
        //             return {
        //                 url: window.location.href,
        //                 haveAngular: !!window.angular
        //             };
        //         }).then(function (obj) {
        //             loaded = (obj.url == expectedUrl && obj.haveAngular);
        //         });

        //         return loaded;
        //     }, timeout);
        // })(expectedUrl, timeout);
        //end of tassoevan's work 
        
        //All I did was remove the ExpectedUrl from tassoevan's work so that once it logs in and checks for Angular, it doesn't matter what page it's on
        (function (timeout) {
            var loaded = false;
        
            browser.wait(function () {
                //The browser.executeScript below still doesn't work in IE
                browser.executeScript(function () {
                    return {
                        haveAngular: !!window.angular
                    };
                }).then(function (obj) {
                    loaded = (obj.haveAngular);
                });

                return loaded;
            }, timeout);
        })(timeout);
        
        //Must have below line after checking for Angular for any further tests once you're logged in to work!
        browser.waitForAngularEnabled(true);
        //You must use a browser.get() statement to truly enable waiting for angular after logging in.
        //I built it in to the login function so that it will never be missed in any test.
        // browser.get(self.homeUrl);
    };
};
module.exports = new LoginPage();