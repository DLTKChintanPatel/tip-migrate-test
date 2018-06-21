'use strict';
var data = require('../pmrdata.module.js');
module.exports = {
    id: 'AUTO-PMR-004',
    title: 'Process Monthly Results by Supplier and Commodity Code',
    dataSet: data.PMR002.dataSet,
    input: data.PMR002.input,
    requirements: ['None'],
    expected: {
        processMonthlyResults: {
            tabs: data.PMR002.expected.processMonthlyResults.tabs
        }
    }
}