'use strict';
var testId = 'AUTO-PMR-022';
var dataSet = 'PMR001';
var path = require('./path.js');
var datapath = path.data + 'databases/' + browser.params.database.server + '/' + browser.params.database.user + '/';
try {
    var data = require(datapath + dataSet + '.module.js');
    module.exports = {
        id: testId,
        title: 'The Application shall allow internal user to calculate ratings by Supplier.',
        dataSet: dataSet,
        input: data.input,
        requirements: ['SM-REQ-266'],
        expected: {
            processMonthlyResults: {
                tabs: {
                    receivingDelivery: {
                        fields: {
                            riDeliveryRatingField: data.expected.processMonthlyResults.tabs.receivingDelivery.fields.riDeliveryRatingField
                        }
                    },
                    receivingQuality: {
                        fields: {
                            riQualityRatingField: data.expected.processMonthlyResults.tabs.receivingQuality.fields.riQualityRatingField
                        }
                    },
                    poDelivery: {
                        fields: {
                            poLineRatingField: data.expected.processMonthlyResults.tabs.poDelivery.fields.poLineRatingField
                        }
                    },
                    correctiveAction: {
                        fields: {
                            trueCaRatingField: data.expected.processMonthlyResults.tabs.correctiveAction.fields.trueCaRatingField,
                            finalCaRatingField: data.expected.processMonthlyResults.tabs.correctiveAction.fields.finalCaRatingField
                        }
                    },
                    nonconformance: {
                        fields: {
                            trueNcRatingField: data.expected.processMonthlyResults.tabs.nonconformance.fields.trueNcRatingField,
                            finalNcRatingField: data.expected.processMonthlyResults.tabs.nonconformance.fields.finalNcRatingField
                        }
                    },
                    qualitative: {
                        fields: {
                            qualitativeRatingField: data.expected.processMonthlyResults.tabs.qualitative.fields.qualitativeRatingField
                        }
                    }
                }
            }
        }
    }
} catch (e) {
    console.log('Unable to run ' + testId + '. Data set ' + dataSet + ' does not exist for database: ' + browser.params.database.user + '@' + browser.params.database.server);
}
