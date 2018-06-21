'use strict';
var data = require('../pmrdata.module.js');
module.exports = {
    id: 'AUTO-PMR-080',
    title: 'The Application shall set the "Receiving Activity" flag to \'R\' (Receiving Activity) if there has been one or more new receivers added (received) for the current month being rated',
    dataSet: data.PMR001.dataSet,
    input: data.PMR001.input,
    requirements: ['SM-REQ-299'],
    expected: {
        processMonthlyResults: {
            tabs: {
                receivingDelivery: {
                    fields: {
                        riDeliveryRatingField: 'R',
                    }
                }
            }
        }
    }
}