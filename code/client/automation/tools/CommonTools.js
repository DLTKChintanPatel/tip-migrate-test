//Common Tools is just that - A set of variables and functions that may need to be used throughout testing over and over again that
//  just don't fit within the confines of a single page object, scope or test.
var CommonTools = function() {
    var self = this;
    self.loadingModal = $('div.dx-loadpanel-wrapper');
    self.loadingMessage = self.loadingModal.$('div.dx-loadpanel-message');
    self.pageBar = $('div.page-bar');
    self.pageBreadcrumb = self.pageBar.$('ul.page-breadcrumb');
    self.pageTitle = self.pageBar.$('div.page-title');

    self.scrollTo = function(element) {
        // Got following code to scroll element into view from user: https://stackoverflow.com/users/5621141/rahul-reddy
        // on StackOverflow question: https://stackoverflow.com/questions/27023768/scroll-down-to-an-element-with-protractor/36890001
        // Original code: browser.executeScript("arguments[0].scrollIntoView();", elm.getWebElement());
        browser.executeScript("arguments[0].scrollIntoView();", element);
    };

    //Waits for the modal "Loading..." window to appear and disappear first, given time in seconds.
    //Can't seem to get it to work quite right because of Protractor's asynchronous nature.
    //Need to make it a PROMISE called "isDoneLoading" so I can use this in my tests: browser.wait(expect(c.isDoneLoading()).toBe(true), 30000).then(function(){...});
    self.waitToLoad = function(t) {
        browser.wait(expect(self.loadingModal.isPresent()).toBe(true), t*1000).then(function() {
            browser.wait(expect(self.loadingModal.isPresent()).toBe(false), t*1000).then(function() {
                return;
            });
        });
    };

    // self.containsNumber = function(field) {
    //     var field = {
    //         name: 'Receiving Delivery Rating Field',
    //         elem: receivingDelivery.riDeliveryRatingField
    //     };
    //     field.elem.getAttribute('value').then(function (value) {
    //         // console.log('Value of ' + field.name + ': ' + value);
    //         since('typeof parseFloat(' + field.name + ') did not return \'number\'').expect(typeof parseFloat(value)).toBe('number');
    //         since('isNaN(parseFloat(' + field.name + ')) returned true.').expect(isNaN(parseFloat(value))).toBe(false);
    //         since(field.name + ' was an empty string.').expect(value).not.toBe('');
    //         since(field.name + ' was an empty string.').expect(value).not.toBe(' ');
    //         since(field.name + '\'s value was falsy.').expect(value).toBeTruthy();
    //     });
    // }

    self.validateFields = function(page,fields) {
        for(x in fields) {
            var elem = eval(page[x]);
            self.scrollTo(elem);
            since(page.name+"."+x+": #{message}").expect(elem.getAttribute('value')).toEqual(fields[x]);
            // console.log("Validated that "+page.name+"."+x+" equals: \'"+fields[x]+"\'");
        }
    };

    //This works for radio buttons too as long as you set the expected data for the radio button being selected to 'true' or null
    self.validateCheckboxes = function(page,checkboxes) {
        for(x in checkboxes) {
            var elem = eval(page[x]);
            self.scrollTo(elem);
            since(page.name+"."+x+": #{message}").expect(elem.getAttribute('checked')).toEqual(checkboxes[x]);
            // console.log("Validated that "+page.name+"."+x+" equals: \'"+checkboxes[x]+"\'");
        }
    };

    self.validateDropdowns = function(page,dropdowns) {
        for(x in dropdowns) {
            var elem = eval(page[x]);
            self.scrollTo(elem);
            since(page.name+"."+x+": #{message}").expect(elem.element(by.css('option:checked')).getText()).toEqual(dropdowns[x]);
            // console.log("Validated that "+page.name+"."+x+" equals: \'"+dropdowns[x]+"\'");
        }
    }

    //isElementFinder function found here: https://stackoverflow.com/questions/43574701/checking-if-an-object-is-locator-or-elementfinder-in-protractorjs
    self.isElementFinder = function(obj) {
        try {
            // you don't care about this output, just that the function can execute
            obj.getTagName();
            return true;
        } catch(e) {
            // for any object that is not an ElementFinder,
            // this should throw an error that 'getTagName' is not defined
            return false;
        }
    };

    self.getElementName = function(elem) {
        var str = '';
		elem.getTagName().then(function(tag) {
            str += tag;
		});
        elem.getAttribute('id').then(function(id) {
            if (id) { str+= ('[id=\"'+id+'\"]'); }
        });
        elem.getAttribute('name').then(function(name) {
            if (name) { str+= ('[name=\"'+name+'\"]'); }
        });
        elem.getAttribute('results').then(function(results) {
            if (results) { str+= ('[results=\"'+results+'\"]'); }
        });
        elem.getAttribute('ng-model').then(function(model) {
            if (model) { str+= ('[ng-model=\"'+model+'\"]'); }
        });

        return str;
    };

    self.selectFromDropdown = function(elem, item) {
        elem.element(by.xpath('option[contains(text(),"' + item + '")]')).click();
    };
}
module.exports = new CommonTools();