'use strict';

var processMonthlyResults = requirePO('ProcessMonthlyResults');
var receivingDelivery = requirePO('ProcessMonthlyResults/ReceivingDelivery');
var receivingQuality = requirePO('ProcessMonthlyResults/ReceivingQuality');
var correctiveAction = requirePO('ProcessMonthlyResults/CorrectiveAction');
var nonconformance = requirePO('ProcessMonthlyResults/Nonconformance');
var poDelivery = requirePO('ProcessMonthlyResults/PODelivery');
var qualitative = requirePO('ProcessMonthlyResults/Qualitative');
var oneMonth = requirePO('ProcessMonthlyResults/OneMonth');
var threeMonth = requirePO('ProcessMonthlyResults/ThreeMonth');
var sixMonth = requirePO('ProcessMonthlyResults/SixMonth');
var twelveMonth = requirePO('ProcessMonthlyResults/TwelveMonth');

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
    },
    oneMonth: {
        pageObj: oneMonth,
        link: processMonthlyResults.oneMonthTab,
        fields: [
                {name: 'oneMonth.riQualityRatingResultField', elem: oneMonth.riQualityRatingResultField},
                {name: 'oneMonth.riQualityRatingQualityRatingField', elem: oneMonth.riQualityRatingQualityRatingField},
                {name: 'oneMonth.riQualityRatingOverallRatingField', elem: oneMonth.riQualityRatingOverallRatingField},
                {name: 'oneMonth.riDeliveryRatingResultField', elem: oneMonth.riDeliveryRatingResultField},
                {name: 'oneMonth.riDeliveryRatingDeliveryRatingField', elem: oneMonth.riDeliveryRatingDeliveryRatingField},
                {name: 'oneMonth.riDeliveryRatingDeliveryRatingField', elem: oneMonth.riDeliveryRatingDeliveryRatingField},
                {name: 'oneMonth.poDeliveryResultField', elem: oneMonth.poDeliveryResultField},
                {name: 'oneMonth.poDeliveryDeliveryRatingField', elem: oneMonth.poDeliveryDeliveryRatingField},
                {name: 'oneMonth.poDeliveryOverallRatingField', elem: oneMonth.poDeliveryOverallRatingField},
                {name: 'oneMonth.finalNcRatingResultField', elem: oneMonth.finalNcRatingResultField},
                {name: 'oneMonth.finalNcRatingQualityRatingField', elem: oneMonth.finalNcRatingQualityRatingField},
                {name: 'oneMonth.finalNcRatingOvrallRatingField', elem: oneMonth.finalNcRatingOvrallRatingField},
                {name: 'oneMonth.finalCaRatingResultField', elem: oneMonth.finalCaRatingResultField},
                {name: 'oneMonth.finalCaRatingQualityRatingField', elem: oneMonth.finalCaRatingQualityRatingField},
                {name: 'oneMonth.finalCaRatingOverallRatingField', elem: oneMonth.finalCaRatingOverallRatingField},
                {name: 'oneMonth.qualitativeAnalysisRatingResultField', elem: oneMonth.qualitativeAnalysisRatingResultField},
                {name: 'oneMonth.qualitativeAnalysisRatingQualityRatingField', elem: oneMonth.qualitativeAnalysisRatingQualityRatingField},
                {name: 'oneMonth.qualitativeAnalysisRatingOverallRatingField', elem: oneMonth.qualitativeAnalysisRatingOverallRatingField},
                {name: 'oneMonth.qualityOneMonthField', elem: oneMonth.qualityOneMonthField},
                {name: 'oneMonth.deliveryOneMonthField', elem: oneMonth.deliveryOneMonthField},
                {name: 'oneMonth.overallOneMonthField', elem: oneMonth.overallOneMonthField}
        ]
    },
    threeMonth: {
        pageObj: threeMonth,
        link: processMonthlyResults.threeMonthTab,
        fields: [
                {name: 'threeMonth.riQualityRatingResultField', elem: threeMonth.riQualityRatingResultField},
                {name: 'threeMonth.riQualityRatingQualityRatingField', elem: threeMonth.riQualityRatingQualityRatingField},
                {name: 'threeMonth.riQualityRatingOverallRatingField', elem: threeMonth.riQualityRatingOverallRatingField},
                {name: 'threeMonth.riDeliveryRatingResultField', elem: threeMonth.riDeliveryRatingResultField},
                {name: 'threeMonth.riDeliveryRatingDeliveryRatingField', elem: threeMonth.riDeliveryRatingDeliveryRatingField},
                {name: 'threeMonth.riDeliveryRatingDeliveryRatingField', elem: threeMonth.riDeliveryRatingDeliveryRatingField},
                {name: 'threeMonth.poDeliveryResultField', elem: threeMonth.poDeliveryResultField},
                {name: 'threeMonth.poDeliveryDeliveryRatingField', elem: threeMonth.poDeliveryDeliveryRatingField},
                {name: 'threeMonth.poDeliveryOverallRatingField', elem: threeMonth.poDeliveryOverallRatingField},
                {name: 'threeMonth.finalNcRatingResultField', elem: threeMonth.finalNcRatingResultField},
                {name: 'threeMonth.finalNcRatingQualityRatingField', elem: threeMonth.finalNcRatingQualityRatingField},
                {name: 'threeMonth.finalNcRatingOvrallRatingField', elem: threeMonth.finalNcRatingOvrallRatingField},
                {name: 'threeMonth.finalCaRatingResultField', elem: threeMonth.finalCaRatingResultField},
                {name: 'threeMonth.finalCaRatingQualityRatingField', elem: threeMonth.finalCaRatingQualityRatingField},
                {name: 'threeMonth.finalCaRatingOverallRatingField', elem: threeMonth.finalCaRatingOverallRatingField},
                {name: 'threeMonth.qualitativeAnalysisRatingResultField', elem: threeMonth.qualitativeAnalysisRatingResultField},
                {name: 'threeMonth.qualitativeAnalysisRatingQualityRatingField', elem: threeMonth.qualitativeAnalysisRatingQualityRatingField},
                {name: 'threeMonth.qualitativeAnalysisRatingOverallRatingField', elem: threeMonth.qualitativeAnalysisRatingOverallRatingField},
                {name: 'threeMonth.qualityThreeMonthField', elem: threeMonth.qualityThreeMonthField},
                {name: 'threeMonth.deliveryThreeMonthField', elem: threeMonth.deliveryThreeMonthField},
                {name: 'threeMonth.overallThreeMonthField', elem: threeMonth.overallThreeMonthField}
        ]
    },
    sixMonth: {
        pageObj: sixMonth,
        link: processMonthlyResults.sixMonthTab,
        fields: [
                {name: 'sixMonth.riQualityRatingResultField', elem: sixMonth.riQualityRatingResultField},
                {name: 'sixMonth.riQualityRatingQualityRatingField', elem: sixMonth.riQualityRatingQualityRatingField},
                {name: 'sixMonth.riQualityRatingOverallRatingField', elem: sixMonth.riQualityRatingOverallRatingField},
                {name: 'sixMonth.riDeliveryRatingResultField', elem: sixMonth.riDeliveryRatingResultField},
                {name: 'sixMonth.riDeliveryRatingDeliveryRatingField', elem: sixMonth.riDeliveryRatingDeliveryRatingField},
                {name: 'sixMonth.riDeliveryRatingDeliveryRatingField', elem: sixMonth.riDeliveryRatingDeliveryRatingField},
                {name: 'sixMonth.poDeliveryResultField', elem: sixMonth.poDeliveryResultField},
                {name: 'sixMonth.poDeliveryDeliveryRatingField', elem: sixMonth.poDeliveryDeliveryRatingField},
                {name: 'sixMonth.poDeliveryOverallRatingField', elem: sixMonth.poDeliveryOverallRatingField},
                {name: 'sixMonth.finalNcRatingResultField', elem: sixMonth.finalNcRatingResultField},
                {name: 'sixMonth.finalNcRatingQualityRatingField', elem: sixMonth.finalNcRatingQualityRatingField},
                {name: 'sixMonth.finalNcRatingOvrallRatingField', elem: sixMonth.finalNcRatingOvrallRatingField},
                {name: 'sixMonth.finalCaRatingResultField', elem: sixMonth.finalCaRatingResultField},
                {name: 'sixMonth.finalCaRatingQualityRatingField', elem: sixMonth.finalCaRatingQualityRatingField},
                {name: 'sixMonth.finalCaRatingOverallRatingField', elem: sixMonth.finalCaRatingOverallRatingField},
                {name: 'sixMonth.qualitativeAnalysisRatingResultField', elem: sixMonth.qualitativeAnalysisRatingResultField},
                {name: 'sixMonth.qualitativeAnalysisRatingQualityRatingField', elem: sixMonth.qualitativeAnalysisRatingQualityRatingField},
                {name: 'sixMonth.qualitativeAnalysisRatingOverallRatingField', elem: sixMonth.qualitativeAnalysisRatingOverallRatingField},
                {name: 'sixMonth.qualitySixMonthField', elem: sixMonth.qualitySixMonthField},
                {name: 'sixMonth.deliverySixMonthField', elem: sixMonth.deliverySixMonthField},
                {name: 'sixMonth.overallSixMonthField', elem: sixMonth.overallSixMonthField}
        ]
    },
    twelveMonth: {
        pageObj: twelveMonth,
        link: processMonthlyResults.twelveMonthTab,
        fields: [
                {name: 'twelveMonth.riQualityRatingResultField', elem: twelveMonth.riQualityRatingResultField},
                {name: 'twelveMonth.riQualityRatingQualityRatingField', elem: twelveMonth.riQualityRatingQualityRatingField},
                {name: 'twelveMonth.riQualityRatingOverallRatingField', elem: twelveMonth.riQualityRatingOverallRatingField},
                {name: 'twelveMonth.riDeliveryRatingResultField', elem: twelveMonth.riDeliveryRatingResultField},
                {name: 'twelveMonth.riDeliveryRatingDeliveryRatingField', elem: twelveMonth.riDeliveryRatingDeliveryRatingField},
                {name: 'twelveMonth.riDeliveryRatingDeliveryRatingField', elem: twelveMonth.riDeliveryRatingDeliveryRatingField},
                {name: 'twelveMonth.poDeliveryResultField', elem: twelveMonth.poDeliveryResultField},
                {name: 'twelveMonth.poDeliveryDeliveryRatingField', elem: twelveMonth.poDeliveryDeliveryRatingField},
                {name: 'twelveMonth.poDeliveryOverallRatingField', elem: twelveMonth.poDeliveryOverallRatingField},
                {name: 'twelveMonth.finalNcRatingResultField', elem: twelveMonth.finalNcRatingResultField},
                {name: 'twelveMonth.finalNcRatingQualityRatingField', elem: twelveMonth.finalNcRatingQualityRatingField},
                {name: 'twelveMonth.finalNcRatingOvrallRatingField', elem: twelveMonth.finalNcRatingOvrallRatingField},
                {name: 'twelveMonth.finalCaRatingResultField', elem: twelveMonth.finalCaRatingResultField},
                {name: 'twelveMonth.finalCaRatingQualityRatingField', elem: twelveMonth.finalCaRatingQualityRatingField},
                {name: 'twelveMonth.finalCaRatingOverallRatingField', elem: twelveMonth.finalCaRatingOverallRatingField},
                {name: 'twelveMonth.qualitativeAnalysisRatingResultField', elem: twelveMonth.qualitativeAnalysisRatingResultField},
                {name: 'twelveMonth.qualitativeAnalysisRatingQualityRatingField', elem: twelveMonth.qualitativeAnalysisRatingQualityRatingField},
                {name: 'twelveMonth.qualitativeAnalysisRatingOverallRatingField', elem: twelveMonth.qualitativeAnalysisRatingOverallRatingField},
                {name: 'twelveMonth.qualityTwelveMonthField', elem: twelveMonth.qualityTwelveMonthField},
                {name: 'twelveMonth.deliveryTwelveMonthField', elem: twelveMonth.deliveryTwelveMonthField},
                {name: 'twelveMonth.overallTwelveMonthField', elem: twelveMonth.overallTwelveMonthField}
        ]
    }
}
