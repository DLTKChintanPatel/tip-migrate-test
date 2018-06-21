'use strict';
var data = require('../pmrdata.module.js');
module.exports = { 
    id: 'AUTO-PMR-024',
    title: 'The Application shall allow internal user to calculate ratings by Commodity.',
    dataSet: data.PMR002.dataSet,
    input: data.PMR002.input,
    requirements: ['SM-REQ-1122'],
    expected: {
        processMonthlyResults: {
            tabs: {
                receivingDelivery: {
                    fields: {
                        riDeliveryRatingField: data.PMR002.expected.processMonthlyResults.tabs.receivingDelivery.fields.riDeliveryRatingField
                    }
                },
                receivingQuality: {
                    fields: {
                        riQualityRatingField: data.PMR002.expected.processMonthlyResults.tabs.receivingQuality.fields.riQualityRatingField
                    }
                },
                poDelivery: {
                    fields: {
                        poLineRatingField: data.PMR002.expected.processMonthlyResults.tabs.poDelivery.fields.poLineRatingField
                    }
                },
                correctiveAction: {
                    fields: {
                        trueCaRatingField: data.PMR002.expected.processMonthlyResults.tabs.correctiveAction.fields.trueCaRatingField,
                        finalCaRatingField: data.PMR002.expected.processMonthlyResults.tabs.correctiveAction.fields.finalCaRatingField
                    }
                },
                nonconformance: {
                    fields: {
                        trueNcRatingField: data.PMR002.expected.processMonthlyResults.tabs.nonconformance.fields.trueNcRatingField,
                        finalNcRatingField: data.PMR002.expected.processMonthlyResults.tabs.nonconformance.fields.finalNcRatingField
                    }
                },
                qualitative: {
                    fields: {
                        qualitativeRatingField: data.PMR002.expected.processMonthlyResults.tabs.qualitative.fields.qualitativeRatingField
                    }
                }
            }
        }
    }
}