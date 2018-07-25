//PMR004
'use strict';
module.exports = {
    dataSet: "PMR007",
    input: {
        processBy:'byPartNumberRadio',
        supplierId:'1013',
        partNumber:'10-40W OIL',
        month:'6',
        year:'2018'
    },
    expected: {
        processMonthlyResults: {
            fields: {
                supplierBySupplierField: '1013',
                supplierDescriptionByPartNumberField: 'Advanced Network Devices',
                distributionGroupField: '',
                partNumberField: '10-40W OIL',
                monthField: '6',
                yearField: '2018',
                fromDateField: '6/01/2018',
                toDateField: '6/30/2018'
            },
            radios: {
                bySupplierRadio: null,
                byPartNumberRadio: 'true',
                byCommodityCodeRadio: null
            }
        }
    }
}