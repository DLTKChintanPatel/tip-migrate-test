'use strict';
var data = require('../pmrdata.module.js');
module.exports = { 
    id: 'AUTO-PMR-014',
    title: 'The Application shall calculate ratings that includes child supplier data and shall not rely on any runtime or setup parameter.',
    //Still need to change everything below this!!!
    dataSet: data.PMR001.dataSet,
    input: data.PMR001.input,
    requirements: ['SM-REQ-258'],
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
                },
                oneMonth: {
                    fields: data.PMR001.expected.processMonthlyResults.tabs.oneMonth.fields
                },
                threeMonth: {
                    fields: data.PMR001.expected.processMonthlyResults.tabs.threeMonth.fields
                },
                sixMonth: {
                    fields: data.PMR001.expected.processMonthlyResults.tabs.sixMonth.fields
                },
                twelveMonth: {
                    fields: data.PMR001.expected.processMonthlyResults.tabs.twelveMonth.fields
                }
            }
        }
    }
}