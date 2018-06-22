'use strict';
// var data = require('../pmrdata.module.js');
// var receivingDelivery = require('../../../../page-objects/ProcessMonthlyResults/ReceivingDelivery.js');
// var c = require('../../../../tools/CommonTools.js');
//This test reads the "Lot Quantity" column values from the Receiving Delivery grid and adds them up, then checks the "Received Pieces" field to ensure it got the same value.
module.exports = {
    id: 'AUTO-PMR-092',
    title: 'The Application shall count received pieces/lots as QtyTotal.',
    dataSet: "PMR001",
    // input: data.PMR001.input,
    requirements: ['SM-REQ-306'],
    expected: {
        processMonthlyResults: {
            tabs: {
                receivingDelivery: {
                    custom: "autopmr092();"
                }
            }
        }
    }
}