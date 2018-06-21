'use strict';
var data = require('../pmrdata.module.js');
module.exports = {
    id: 'AUTO-PMR-084',
    title: 'The Application shall display receiving records in grid that are used in rating.',
    dataSet: data.PMR001.dataSet,
    input: data.PMR001.input,
    requirements: ['SM-REQ-304'],
    expected: {
        processMonthlyResults: {
            tabs: {
                receivingDelivery: {
                    grids: [
                        {
                            gridId: data.PMR001.expected.processMonthlyResults.tabs.receivingDelivery.grids[0].gridId,
                            rows: data.PMR001.expected.processMonthlyResults.tabs.receivingDelivery.grids[0].rows
                        }
                    ]
                }
            }
        }
    }
}