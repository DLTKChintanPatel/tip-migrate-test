var SideMenu = function() {
    var self = this;
    self.name = 'SideMenu';
    //All Side Menu items should be:
    //var menuItem = $('#sideBarMenu').$$('li.nav-item').$$('a[href="ITEM URL HERE"]');
    self.scope = $('ul#sideBarMenu');
    self.navStr = 'li.nav-item';
    //Obviously still need to add the URLs for anything other than PMR
    self.sideBarTogglerButton = self.scope.$('.sidebar-toggler');
    self.dashboardLink = self.scope.$(self.navStr).$('a[href=""]');
    self.nonconformanceLink = self.scope.$(self.navStr).$('a[href=""]');
    self.sourceInspectionLink = self.scope.$(self.navStr).$('a[href=""]');
    self.supplierMasterLink = self.scope.$('a[ui-sref="app.suppliermaster.supplierquery"]');
    self.letterDistributionLink = self.scope.$(self.navStr).$('a[href=""]');
    self.processMonthlyResultsLink = self.scope.$(self.navStr).$('a[href="#!/app/processmonthlyresults/receivingdelivery"]');
    self.purchasingDetailLink = self.scope.$(self.navStr).$('a[href=""]');
    self.supplierRecoveryLink = self.scope.$(self.navStr).$('a[href=""]');
    self.viewMonthlyResultsLink = self.scope.$(self.navStr).$('a[href=""]');
    self.shopFloorLink = self.scope.$(self.navStr).$('a[href=""]');

    //Expand/Collapse functions aren't properly checking; need to rework/fix
    //Reworked - need to check the fix

    //From user: https://stackoverflow.com/users/393005/sergey-k
    //on StackOverflow question: https://stackoverflow.com/questions/20268128/how-to-test-if-an-element-has-class-using-protractor
    var hasClass = function (element, cls) {
        return element.getAttribute('class').then(function (classes) {
            return classes.split(' ').indexOf(cls) !== -1;
        });
    };
    // expect(hasClass(element(by.name('getoffer')), 'ngDirty')).toBe(true);


    self.expand = function() {
        self.scope.getAttribute('class').then(function(text) {
            if(text.includes('closed')) {
            //if($('#sideMenu.page-sidebar-menu-closed').isPresent() == true) {
                self.sideBarTogglerButton.click();
            } else {
                console.log('Side Bar Menu is already open.');
            }
        });
    };

    //Collapse function not working; it is clicking even when the menu is already collapsed
    self.collapse = function() {
        self.scope.getAttribute('class').then(function(text) {
            if(!text.includes('closed')) {
            //if($('#sideMenu.page-sidebar-menu-closed').isPresent() == true) {
                self.sideBarTogglerButton.click();
            } else {
                console.log('Side Bar Menu is already closed.');
            }
        });
    };
};
module.exports = new SideMenu();