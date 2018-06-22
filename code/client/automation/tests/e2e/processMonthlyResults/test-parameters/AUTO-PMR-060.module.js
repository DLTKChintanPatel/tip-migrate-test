'use strict';
var data = require('../pmrdata.module.js');
module.exports = {
    id: 'AUTO-PMR-060',
    title: 'The Application shall calculate a receiving delivery rating using the rate method of window.',
    dataSet: data.PMR004.dataSet,
    input: data.PMR004.input,
    requirements: ['SM-REQ-291'],
    expected: {
        processMonthlyResults: {
            tabs: {
                receivingDelivery: data.PMR004.expected.processMonthlyResults.tabs.receivingDelivery
            }
        }
    }
}