var TopMenu = function() {
    var self = this;
    self.scope = $('div.top-menu');
        self.userInfo = self.scope.$('#header_notification_bar');
        self.settingsCog = self.scope.$('a#dropdownAnchor');
        self.settingsCogParent = self.scope.$('li.dropdown-user.dropdown');
            self.enableLanguageLink = self.scope.$('a[ng-click="vm.enableLanguage()"]');
            self.changeLanguageLink = self.scope.$('a[ng-click="vm.changeLANG()"]');
            
            //Below xpath for administrationMenu finds an li.dropdown-submenu element that contains an element with text "Administration" at ANY depth below the li.
            //This is only a good idea to do here, in a very small, finite menu structure. It has to select the 'li' and not the 'a' element
            //  in order for the submenu items to properly build on the element path (becuase they are not children of the 'a' element which is itself a child of the 'li')
            //Got solution from: https://stackoverflow.com/questions/38942850/xpath-select-div-that-contains-class-and-whose-specific-child-element-contains
            
            //Administration sub-menu
            self.administrationMenu = self.scope.$('ul.nav').$('ul.dropdown-menu-default').element(by.xpath('//li[contains(@class, "dropdown-submenu") and contains(.//a, "Administration")]'));
            self.administrationMenuHoverOver = self.administrationMenu.element(by.xpath('//a[contains(text(),"Administration")]'));
                //Code Maintenance sub-menu
                self.codeMaintenanceMenu = self.administrationMenu.element(by.xpath('//li[contains(@class, "dropdown-submenu")]//a[contains(text(),"Code Maintenance")]'));
                    self.capabilityCodeLink = self.codeMaintenanceMenu.$('a[ng-click="vm.setURL(\'app.codemaintenance.capabilitycode\')"]');
                    self.qualitativeIndicatorLink = self.codeMaintenanceMenu.$('a[ng-click="vm.setURL(\'app.codemaintenance.qualitativeindicator\')"]');
                    self.supplierTypeLink = self.codeMaintenanceMenu.$('a[ng-click="vm.setURL(\'app.codemaintenance.suppliertype\')"]');
                    self.supplierStatusLink = self.codeMaintenanceMenu.$('a[ng-click="vm.setURL(\'app.codemaintenance.supplierstatus\')"]');
                    self.surveyApprovalClassLink = self.codeMaintenanceMenu.$('a[ng-click="vm.setURL(\'app.codemaintenance.surveyapproval\')"]');
                //Set Up sub-menu
                self.setUpMenu = self.administrationMenu.element(by.xpath('//li[contains(@class, "dropdown-submenu")]//a[contains(text(),"Set Up")]'));
                    self.supplierCategoryLink = self.setUpMenu.element(by.xpath('//a[contains(text(),"Supplier Category")]'));
                    self.supplierLetterTypeLink = self.setUpMenu.$('a[href="#!/app/suppliermanagement/suppliercommadmin/letterlist"]');
                self.preferenceLink = self.administrationMenu.$('[ng-click="vm.userPreference()"]');
            self.changeBusinessUnitLink = self.scope.$('a[ng-click="vm.changeBU()"]');
            self.changePasswordLink = self.scope.$('a[ng-click="vm.cleanData()"]');
            self.aboutLink = self.scope.$('a[ng-click="vm.openAboutModal()"]');
            self.logOutLink = self.scope.$('a[ng-click="vm.logout()"]');

    self.logOut = function() {
        self.settingsCogParent.getAttribute('class').then(function(classes) {
        // self.settingsCog.getAttribute('aria-expanded').then(function(expanded) {
        // self.logOutLink.isDisplayed().then(function (isVisible) {
            if (classes.includes('open')) {
                self.logOutLink.click();
            } else {
                self.settingsCog.click();
                self.logOutLink.click();
            }
        });
    };

    //TODO Get rid of this atrocity and build a navigation function to pick the menu option that is passed to it...
    function selectSC() {
        browser.wait(expect(self.settingsCog.isPresent()).toBe(true), 10000).then(function() {
            self.settingsCog.click();
            browser.sleep(500);
            browser.wait(expect(self.administrationMenuHoverOver.isPresent()).toBe(true), 10000).then(function() {
                browser.actions().mouseMove(self.administrationMenuHoverOver).perform();
                browser.sleep(500);
                browser.wait(expect(self.setUpMenu.isPresent()).toBe(true), 10000).then(function() {
                    browser.actions().mouseMove(self.administrationMenuHoverOver).mouseMove(self.setUpMenu).perform();
                    browser.sleep(500);
                    browser.actions().mouseMove(self.supplierCategoryLink).click().perform();
                });
            });
        });
    };

    self.select = function(x) {
        if(x == 'supplierCategoryLink') {
            selectSC();
            return;
        } else {
            self.menuItem = eval(x);
            self.menuItem.isDisplayed().then(function (isVisible) {
                if (isVisible) {
                    self.menuItem.click();
                } else {
                    self.settingsCog.click();
                    self.menuItem.click();
                }
            });
        }

/*         if(settingsMenu.contains(menuItem)) {
            menuItem.isDisplayed().then(function (isVisible) {
                if (isVisible) {
                    menuItem.click();
                } else {
                    settingsCog.click();
                    menuItem.click();
                }
            });
        } */
        /* else if(administrationMenu.contains(menuItem)) {
            browser.actions().mouseMove(administrationMenu).perform();
            menuItem.click();
        } else if(codeMaintenanceMenu.contains(menuItem)) {
            browser.actions().mouseMove(administrationMenu).perform();
            browser.actions().mouseMove(codeMaintenanceMenu).perform();
            menuItem.click();
        } else if(setUpMenu.contains(menuItem)) {
            browser.actions().mouseMove(administrationMenu).perform();
            browser.actions().mouseMove(setUpMenu).perform();
            menuItem.click();
        } else{
            console.log("Could not find the specified menu item: " + x);
        }*/

    };
};
module.exports = new TopMenu();