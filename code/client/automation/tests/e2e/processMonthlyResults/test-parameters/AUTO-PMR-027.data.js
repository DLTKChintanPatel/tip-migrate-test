'use strict';
var path = require('./path.js');
var processMonthlyResults = require(path.pos + 'ProcessMonthlyResults.js');
var receivingDelivery = require(path.pos + 'ProcessMonthlyResults/ReceivingDelivery.js');
var receivingQuality = require(path.pos + 'ProcessMonthlyResults/ReceivingQuality.js');
var correctiveAction = require(path.pos + 'ProcessMonthlyResults/CorrectiveAction.js');
var nonconformance = require(path.pos + 'ProcessMonthlyResults/Nonconformance.js');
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
