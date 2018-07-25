'use strict';
var testId = 'AUTO-PMR-223';
var dataSet = 'PMR001';
var since = require('jasmine2-custom-message');
var path = require('./path.js');
var datapath = path.data + 'databases/' + browser.params.database.server + '/' + browser.params.database.user + '/';
var topMenu = require(path.pos + 'TopMenu.js')
var supplierCategory = require(path.pos + 'SupplierCategory.js');
var list = require(path.pos + 'SupplierCategory/List.js');
var comments = require(path.pos + 'SupplierCategory/Comments.js');
var general = require(path.pos + 'SupplierCategory/General.js');
var blendedRating = require(path.pos + 'SupplierCategory/BlendedRating.js');
var em = require(path.pos + 'Modals/ErrorModal.js');

try {
    var data = require(datapath + dataSet + '.module.js');
    module.exports = {
        id: testId,
        title: 'The Application shall provide the ability to manage an Overall blend.',
        dataSet: dataSet,
        input: data.input,
        requirements: ['SM-REQ-136'],
        runTest: function () {
            this.testFunction();
        },
        testFunction: function () {
            //Read in original values; tried to put this in a setup() function, but ran into scope issues with the this.originalValues...
            topMenu.select('supplierCategoryLink');
            browser.wait(supplierCategory.scope.isPresent(), 5000);
            list.selectSupplierCategory(data.expected.supplier.category);
            supplierCategory.blendedRatingTab.click();

            var originalValues = {
                'overallReceivingWeightField': '',
                'overallPoLineWeightField': '',
                'overallQualitativeWeightField': '',
                'overallRiQualityRatingWeightField': '',
                'overallFinalNcRatingWeightField': '',
                'overallFinalCaRatingWeightField': '',
                'overallDpmoRatingWeightField': ''
            };

            var fieldsToCheck = Object.keys(originalValues);

            fieldsToCheck.forEach(function (field) {
                var fieldStr = 'blendedRating.' + field;
                var elem = eval(fieldStr);
                elem.getAttribute('value').then(function (originalValue) {
                    originalValues[field] = originalValue;
                });
            });

            //Start of actual test:
            expect(blendedRating.sumSection('overall')).toBe(100);


            expect(blendedRating.scope.isPresent()).toBe(true);
            var receivingWeight = 4;
            var poWeight = 4;
            var qualitativeWeight = 32;
            var riQualityRatingWeight = 13;
            var finalNcRatingWeight = 15;
            var finalCaRatingWeight = 24;
            var dpmoRatingWeight = 8;
            var expectedSum = receivingWeight + poWeight + qualitativeWeight + riQualityRatingWeight + finalNcRatingWeight + finalCaRatingWeight + dpmoRatingWeight;

            blendedRating.overallReceivingWeightField.click().clear().sendKeys(receivingWeight);
            blendedRating.overallPoLineWeightField.click().clear().sendKeys(poWeight);
            blendedRating.overallQualitativeWeightField.click().clear().sendKeys(qualitativeWeight);
            blendedRating.overallRiQualityRatingWeightField.click().clear().sendKeys(riQualityRatingWeight);
            blendedRating.overallFinalNcRatingWeightField.click().clear().sendKeys(finalNcRatingWeight);
            blendedRating.overallFinalCaRatingWeightField.click().clear().sendKeys(finalCaRatingWeight);
            blendedRating.overallDpmoRatingWeightField.click().clear().sendKeys(dpmoRatingWeight);

            expect(blendedRating.sumSection('overall')).toBe(expectedSum);
            supplierCategory.commentsTab.click();
            comments.saveButton.click().then(function () {
                browser.wait(list.scope.isPresent(), 10000);
                list.selectSupplierCategory(data.expected.supplier.category);
                browser.wait(general.scope.isPresent(), 10000).then(function () {
                    supplierCategory.blendedRatingTab.click();
                    expect(blendedRating.sumSection('overall')).toBe(100);
                    expect(blendedRating.overallReceivingWeightField.getAttribute('value')).toBe(receivingWeight.toString());
                    expect(blendedRating.overallPoLineWeightField.getAttribute('value')).toBe(poWeight.toString());
                    expect(blendedRating.qualityQualitativeWeightField.getAttribute('value')).toBe(qualitativeWeight.toString());
                    expect(blendedRating.qualityRiQualityRatingWeightField.getAttribute('value')).toBe(riQualityRatingWeight.toString());
                    expect(blendedRating.qualityFinalNcRatingWeightField.getAttribute('value')).toBe(finalNcRatingWeight.toString());
                    expect(blendedRating.qualityFinalCaRatingWeightField.getAttribute('value')).toBe(finalCaRatingWeight.toString());
                    expect(blendedRating.qualityDpmoRatingWeightField.getAttribute('value')).toBe(dpmoRatingWeight.toString());
                });
            }).then(function () {
                fieldsToCheck.forEach(function (field) {
                    var fieldStr = 'blendedRating.' + field;
                    var elem = eval(fieldStr);
                    elem.click().clear().sendKeys(originalValues[field]);
                });

                supplierCategory.commentsTab.click();
                comments.saveButton.click();
            });
        }
    }
} catch (e) {
    console.log('Unable to run ' + testId + '. Data set ' + dataSet + ' does not exist for database: ' + browser.params.database.user + '@' + browser.params.database.server);
}
