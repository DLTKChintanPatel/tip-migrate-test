'use strict';
var data = require('../pmrdata.module.js');
module.exports = { 
    id: 'AUTO-PMR-022',
    title: 'The Application shall allow internal user to calculate ratings by Supplier.',
    dataSet: data.PMR001.dataSet,
    input: data.PMR001.input,
    requirements: ['SM-REQ-266'],
    expected: {
        processMonthlyResults: {
            tabs: {
                receivingDelivery: {
                    fields: {
                        riDeliveryRatingField: data.PMR001.expected.processMonthlyResults.tabs.receivingDelivery.fields.riDeliveryRatingField
                    }
                },
                receivingQuality: {
                    fields: {
                        riQualityRatingField: data.PMR001.expected.processMonthlyResults.tabs.receivingQuality.fields.riQualityRatingField
                    }
                },
                poDelivery: {
                    fields: {
                        poLineRatingField: data.PMR001.expected.processMonthlyResults.tabs.poDelivery.fields.poLineRatingField
                    }
                },
                correctiveAction: {
                    fields: {
                        trueCaRatingField: data.PMR001.expected.processMonthlyResults.tabs.correctiveAction.fields.trueCaRatingField,
                        finalCaRatingField: data.PMR001.expected.processMonthlyResults.tabs.correctiveAction.fields.finalCaRatingField
                    }
                },
                nonconformance: {
                    fields: {
                        trueNcRatingField: data.PMR001.expected.processMonthlyResults.tabs.nonconformance.fields.trueNcRatingField,
                        finalNcRatingField: data.PMR001.expected.processMonthlyResults.tabs.nonconformance.fields.finalNcRatingField
                    }
                },
                qualitative: {
                    fields: {
                        qualitativeRatingField: data.PMR001.expected.processMonthlyResults.tabs.qualitative.fields.qualitativeRatingField
                    }
                }
            }
        }
    }
}