'use strict';

var processMonthlyResults = requirePO('ProcessMonthlyResults');
var receivingDelivery = requirePO('ProcessMonthlyResults/ReceivingDelivery');
var receivingQuality = requirePO('ProcessMonthlyResults/ReceivingQuality');
var correctiveAction = requirePO('ProcessMonthlyResults/CorrectiveAction');
var nonconformance = requirePO('ProcessMonthlyResults/Nonconformance');
var poDelivery = requirePO('ProcessMonthlyResults/PODelivery');
var qualitative = requirePO('ProcessMonthlyResults/Qualitative');

module.exports = {
    receivingDelivery: {
        pageObj: receivingDelivery,
        link: processMonthlyResults.receivingDeliveryTab,
        grid: receivingDelivery.receivingDeliveryGrid,
        fields: [
            {name: 'receivingDelivery.riDeliveryRatingField', elem: receivingDelivery.riDeliveryRatingField}
        ]
    },
    receivingQuality: {
        pageObj: receivingQuality,
        link: processMonthlyResults.receivingQualityTab,
        grid: receivingQuality.receivingQualityGrid,
        fields: [
            {name: 'receivingQuality.riQualityRatingField', elem: receivingQuality.riQualityRatingField}
        ]
    },
    poDelivery: {
        pageObj: poDelivery,
        link: processMonthlyResults.poDeliveryTab,
        fields: [
            {name: 'poDelivery.poLineRatingField', elem: poDelivery.poLineRatingField}
        ]
    },
    correctiveAction: {
        pageObj: correctiveAction,
        link: processMonthlyResults.correctiveActionTab,
        grid: correctiveAction.correctiveActionGrid,
        fields: [
            {name: 'correctiveAction.trueCaRatingField', elem: correctiveAction.trueCaRatingField},
            {name: 'correctiveAction.finalCaRatingField', elem: correctiveAction.finalCaRatingField}
        ]
    },
    nonconformance: {
        pageObj: nonconformance,
        link: processMonthlyResults.nonconformanceTab,
        grid: nonconformance.nonconformanceGrid,
        fields: [
            {name: 'nonconformance.trueNcRatingField', elem: nonconformance.trueNcRatingField},
            {name: 'nonconformance.finalNcRatingField', elem: nonconformance.finalNcRatingField}
        ]
    },
    qualitative: {
        pageObj: qualitative,
        link: processMonthlyResults.qualitativeTab,
        fields: [
            {name: 'qualitative.qualitativeRatingField', elem: qualitative.qualitativeRatingField}
        ]
    }
}
