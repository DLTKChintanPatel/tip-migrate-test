'use strict';

var processMonthlyResults = requirePO('ProcessMonthlyResults');
var receivingDelivery = requirePO('ProcessMonthlyResults/ReceivingDelivery');
var receivingQuality = requirePO('ProcessMonthlyResults/ReceivingQuality');
var correctiveAction = requirePO('ProcessMonthlyResults/CorrectiveAction');
var nonconformance = requirePO('ProcessMonthlyResults/Nonconformance');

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
    }
}
