'use strict';
var data = require('../pmrdata.module.js');
module.exports = { 
    id: 'AUTO-PMR-023',
    title: 'The Application shall allow internal user to calculate ratings by Part Number.',
    dataSet: data.PMR004.dataSet,
    input: data.PMR004.input,
    requirements: ['SM-REQ-1121'],
    expected: {
        processMonthlyResults: {
            tabs: {
                receivingDelivery: {
                    fields: {
                        riDeliveryRatingField: data.PMR004.expected.processMonthlyResults.tabs.receivingDelivery.fields.riDeliveryRatingField
                    }
                },
                receivingQuality: {
                    fields: {
                        riQualityRatingField: data.PMR004.expected.processMonthlyResults.tabs.receivingQuality.fields.riQualityRatingField
                    }
                },
                poDelivery: {
                    fields: {
                        poLineRatingField: data.PMR004.expected.processMonthlyResults.tabs.poDelivery.fields.poLineRatingField
                    }
                },
                correctiveAction: {
                    fields: {
                        trueCaRatingField: data.PMR004.expected.processMonthlyResults.tabs.correctiveAction.fields.trueCaRatingField,
                        finalCaRatingField: data.PMR004.expected.processMonthlyResults.tabs.correctiveAction.fields.finalCaRatingField
                    }
                },
                nonconformance: {
                    fields: {
                        trueNcRatingField: data.PMR004.expected.processMonthlyResults.tabs.nonconformance.fields.trueNcRatingField,
                        finalNcRatingField: data.PMR004.expected.processMonthlyResults.tabs.nonconformance.fields.finalNcRatingField
                    }
                },
                qualitative: {
                    fields: {
                        qualitativeRatingField: data.PMR004.expected.processMonthlyResults.tabs.qualitative.fields.qualitativeRatingField
                    }
                }
            }
        }
    }
}