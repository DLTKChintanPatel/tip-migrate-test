'use strict';
var testId = 'AUTO-PMR-030';
var dataSet = 'PMR001';
var datapath = '../../../../data/databases/' + browser.params.database.server + '/' + browser.params.database.user + '/';
try {
    var data = require(datapath + dataSet + '.module.js');
    module.exports = { 
        id: testId,
        title: 'The Application shall calculate ratings for all rating types when calculating a rating (Receiving, Nonconformance, Corrective Action, Purchase Order, Qualitative and Blended).',
        dataSet: dataSet,
        input: data.input,
        requirements: ['SM-REQ-272'],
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
                    },
                    oneMonth: {
                        fields: data.expected.processMonthlyResults.tabs.oneMonth.fields
                    },
                    threeMonth: {
                        fields: data.expected.processMonthlyResults.tabs.threeMonth.fields
                    },
                    sixMonth: {
                        fields: data.expected.processMonthlyResults.tabs.sixMonth.fields
                    },
                    twelveMonth: {
                        fields: data.expected.processMonthlyResults.tabs.twelveMonth.fields
                    }
                }
            }
        }
    }
} catch(e) {
    console.log('Unable to run ' + testId + '. Data set ' + dataSet + ' does not exist for database: ' + browser.params.database.user + '@' + browser.params.database.server);
}