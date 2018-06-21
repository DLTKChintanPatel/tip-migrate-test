'use strict';
var data = require('../pmrdata.module.js');
module.exports = {
    id: 'AUTO-PMR-079',
    title: 'The Application shall set the "Receiving Activity" flag to \'N\' (no activity) if there has been no receiver activity (new receivers) for the current month being rated',
    dataSet: data.PMR005.dataSet,
    input: data.PMR005.input,
    requirements: ['SM-REQ-298'],
    expected: {
        processMonthlyResults: {
            tabs: {
                receivingDelivery: {
                    fields: {
                        riDeliveryRatingField: 'N',
                    },
                    grids: [
                        data.PMR005.expected.processMonthlyResults.tabs.receivingDelivery.grids[0]
                    ]
                }
            }
        }
    }
}