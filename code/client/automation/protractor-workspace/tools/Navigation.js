'use strict';
var settings = requirePO('MegaMenu/Settings');
var Navigation = function () {
    var self = this;

    self.to = function (desiredPage) {
        //This recursively looks through a page's parent elements and clicks through the necessary links as they are defined in each PO until it reaches the desired page.
        var continueLooking = true;

        function navigateTo(page) {
            page = page;
            return new Promise(function (resolve) {
                //If the desired page is currently on screen, stop navigating
                desiredPage.scope.isPresent().then(function (desiredPagePresent) {
                    // console.log(desiredPage.name + ' is present: ' + desiredPagePresent);
                    desiredPagePresent === true ? continueLooking = false :
                        //Else if the "current" page is on screen, change current page back to desired page to start search over again from the bottom
                        page.scope.isPresent().then(function (currentPagePresent) {
                            // console.log(page.name + ' is present: ' + currentPagePresent);
                            currentPagePresent === true ? page = desiredPage :
                            //Else if the current page does not have a parent, click the page's link
                            typeof page.parent === "undefined" ? page.link.click()
                                //Else If current page has a parent and the parent page is on screen, click the link for the current page
                                //Else change current page to parent page
                                : page.parent.scope.isPresent().then(function (parentPagePresent) {
                                    // console.log(page.parent.name + ' is present: ' + parentPagePresent);
                                    parentPagePresent === true ? page.link.click() : page = page.parent;
                                });
                        });
                }).then(function () {
                    resolve(continueLooking);
                });
            }).then(function (continueLooking) {
                return continueLooking ?
                    navigateTo(page) :
                    true;
                    // console.log("Navigated to page: " + desiredPage.name);
            });
        }

        //If the desired page has a link, use the navigate method above.
        //Else if the desired page has a URL, go to that URL directly.
        //Else return error message because the page can't be navigated to.
        return !(typeof desiredPage.link === "undefined") ? browser.wait(navigateTo(desiredPage)) : !(typeof desiredPage.url === "undefined") ? browser.get(desiredPage.url) : console.error('No link or URL defined. Unable to navigate to desired page: ' + desiredPage.name);
    };

    self.logOut = function() {
        self.to(settings);
        settings.logOutLink.click();
    };
};
module.exports = new Navigation();
