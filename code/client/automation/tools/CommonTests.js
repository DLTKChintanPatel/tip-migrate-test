//Common Tests is just that - A set of tests that will need to be run over and over again.
'use strict';
var CommonTests = function () {
    var self = this;

    self.containsNumber = function (fieldToTest) {
        // var field = {
        //     name: 'Receiving Delivery Rating Field',
        //     elem: receivingDelivery.riDeliveryRatingField
        // };
        let field = {
            name: fieldToTest.name || 'Unknown Field',
            elem: fieldToTest.elem || fieldToTest
        };

        // console.log("Field name: " + field.name);

        field.elem.getAttribute('value').then(function (value) {
            // console.log('Value of ' + field.name + ': ' + value);
            since('typeof parseFloat(' + field.name + ') did not return \'number\'').expect(typeof parseFloat(value)).toBe('number');
            since('isNaN(parseFloat(' + field.name + ')) returned true.').expect(isNaN(parseFloat(value))).toBe(false);
            since(field.name + ' was an empty string.').expect(value).not.toBe('');
            since(field.name + ' was an empty string.').expect(value).not.toBe(' ');
            since(field.name + ' contained a falsy value.').expect(value).toBeTruthy();
        });
    };

    self.validateField = function (field, expected) {
        //For multiple fields, in the spec itself, use Jasmine Data Provider to run this function for each field.
        since(field.name + ': #{message}').expect(field.elem.getAttribute('value')).toEqual(expected);
    };

    self.validateCheckbox = function (field, expected) {
        //This works for radio buttons too as long as you set the expected data for the radio button being selected to 'true' or null
        //For multiple fields, in the spec itself, use Jasmine Data Provider to run this function for each checkbox/radio button.
        since(field.name + ': #{message}').expect(field.elem.getAttribute('checked')).toEqual(expected);
    };

    self.validateDropdown = function (field, expected) {
        //For multiple dropdowns, in the spec itself, use Jasmine Data Provider to run this function for each dropdown.
        since(field.name + ': #{message}').expect(field.elem.element(by.css('option:checked')).getText()).toEqual(expected);
    }; 
}
module.exports = new CommonTests();
