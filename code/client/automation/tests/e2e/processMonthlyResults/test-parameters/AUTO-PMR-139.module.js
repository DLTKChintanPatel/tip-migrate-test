'use strict';
var testId = 'AUTO-PMR-139';
var dataSet = 'PMR001';
var path = require('./path.js');
var datapath = path.data + 'databases/' + browser.params.database.server + '/' + browser.params.database.user + '/';
try {
    var data = require(datapath + dataSet + '.module.js');
    module.exports = {
        id: testId,
        title: 'The Application shall calculate a purchase order rating using the rate method of window.',
        dataSet: dataSet,
        input: data.input,
        requirements: ['SM-REQ-329'],
        expected: {
            processMonthlyResults: {
                tabs: {
                    poDelivery: {
                        fields: {
                            poLineRatingField: data.expected.processMonthlyResults.tabs.poDelivery.fields.poLineRatingField
                        },
                        radios: {
                            dateRangeWindowRadio: 'true'
                        }
                    }
                }
            }
        }
    }
} catch(e) {
    console.log('Unable to run ' + testId + '. Data set ' + dataSet + ' does not exist for database: ' + browser.params.database.user + '@' + browser.params.database.server);
}