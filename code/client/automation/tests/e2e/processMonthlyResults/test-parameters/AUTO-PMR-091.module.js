'use strict';
// var data = require('../pmrdata.module.js');
// var receivingDelivery = require('../../../../page-objects/ProcessMonthlyResults/ReceivingDelivery.js');
module.exports = {
    id: 'AUTO-PMR-091',
    title: 'The Application shall calculate % On Time Pieces and % On Time Lots using following formula: ((QtyTotal - (QtyEarly + QtyLate)) / QtyTotal) * 100',
    dataSet: 'PMR001',
    // input: data.PMR001.input,
    requirements: ['SM-REQ-305'],
    expected: {
        processMonthlyResults: {
            tabs: {
                receivingDelivery: {
                    custom: "autopmr091();"
                }
            }
        }
    }
}