'use strict';
var data = require('../pmrdata.module.js');
module.exports = {
    id: 'AUTO-PMR-098',
    title: 'The Application shall calculate final Receiving Delivery Rating using following equation: ((% On Time Pieces * Delivery Weighting of Pieces) + (% On Time Lots * Delivery Weighting of Lots)) / 100',
    dataSet: data.PMR006.dataSet,
    input: data.PMR006.input,
    requirements: ['SM-REQ-311'],
    expected: {
        processMonthlyResults: {
            tabs: {
                receivingDelivery: {
                    custom: "autopmr098(100,0);"
                }
            }
        }
    }
}