'use strict';
var testId = 'AUTO-PMR-014';
var path = require('./path.js');
var dataSet = ''
var datapath = path.data + 'databases/' + browser.params.database.server + '/' + browser.params.database.user + '/';
try {
    var data = require(datapath + dataSet + '.module.js');
    module.exports = { 
        id: testId,
        title: 'The Application shall calculate ratings that includes child supplier data and shall not rely on any runtime or setup parameter.',
        //Still need to change everything below this!!!
        dataSet: dataSet,
        input: data.input,
        requirements: ['SM-REQ-258'],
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