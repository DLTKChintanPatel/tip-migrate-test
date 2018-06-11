//Process Monthly Results Data
'use strict';

module.exports = [
     /* {
        dataName: 'pmr intended failures',
        input: {
            processBy:'byPartNumberRadio',
            supplierId:'1013',
            partNumber:'XA1000',
            month:'5',
            year:'2018'
        },
        expected: {
            processMonthlyResults: {
                fields: {
                    supplierByPartNumberField: '14',
                    supplierNameByPartNumberField: 'MJK Aero',
                    distributionGroupField: '',
                    monthField: '3',
                    yearField: '2017',
                    fromDateField: '2/11/2018',
                    toDateField: '2/31/2018'
                },
                radios: {
                    bySupplierRadio: true,
                    byPartNumberRadio: 'true',
                    byCommodityCodeRadio: null
                },
                tabs: {
                    receivingDelivery: {
                        fields: {
                            allowableDaysEarlyField: '3',
                            allowableDaysLateField: '3',
                            receivingActivityField: 'N',
                            receivedPiecesField: '0',
                            receivedLotsField: '0',
                            earlyPiecesField: '0',
                            earlyLotsField: '0',
                            latePiecesField: '0',
                            lateLotsField: '0',
                            percentOnTimePiecesField: '0',
                            percentOnTimeLotsField: '0',
                            percentEarlyPiecesField: '0',
                            percentEarlyLotsField: '0',
                            percentLatePiecesField: '0',
                            percentLateLotsField: '0',
                            riDeliveryRatingField: '0'
                        },
                        radios: {
                            dateScheduledRadio: true,
                            datePromisedRadio: true,
                            dateMrpNeededRadio: false,
                            dateRangeWindowRadio: false,
                            dateRangeScaleRadio: false
                        },
                        grids: [
                            {
                                gridId: "vm.gridContainer",
                                rows: "No data"
                            },
                            {
                                gridId: "vm.gridDaysEarlyLate",
                                rows: [
                                    {"Days (Early/Late)":"-1"},
                                    {"Days (Early/Late)":"1","Scale Factor":"1"},
                                    {"Days (Early/Late)":"2","Scale Factor":"1"},
                                    {"Days (Early/Late)":"5","Scale Factor":"1.25"}
                                ]                
                            }
                        ] 
                    },
                    receivingQuality: {
                        checkboxes: {
                            baseQualityRatingsCheckbox: "false"
                        },
                        fields: {
                            receivingActivityField: "R",
                            acceptedPiecesField: "0",
                            acceptedLotsField: "0",
                            rejectedPiecesField: "0",
                            rejectedLotsField: "0",
                            percentAcceptedPiecesField: "0",
                            percentAcceptedLotsField: "0",
                            riQualityRatingField: "100"
                        },
                        grids: [
                            {
                                gridId: "vm.gridContainer",
                                rows: [{"Header1":"fakecell1"}]
                            }
                        ]
                    }
                }
            }
        }
     } */
    {
        dataName: 'pmr001',
        input: {
            processBy:'bySupplierRadio',
            supplierId:'1013',
            month:'4',
            year:'2018'
        },
        expected: {
            processMonthlyResults: {
                fields: {
                    supplierBySupplierField: '1013',
                    supplierDescriptionBySupplierField: 'Advanced Network Devices',
                    distributionGroupField: '',
                    monthField: '4',
                    yearField: '2018',
                    fromDateField: '4/01/2018',
                    toDateField: '4/30/2018'
                },
                radios: {
                    bySupplierRadio: null,
                    byPartNumberRadio: 'true',
                    byCommodityCodeRadio: null
                },
                tabs: {
                    receivingDelivery: {
                        fields: {
                            allowableDaysEarlyField: '3',
                            allowableDaysLateField: '3',
                            receivingActivityField: 'R',
                            receivedPiecesField: '35',
                            receivedLotsField: '8',
                            earlyPiecesField: '0',
                            earlyLotsField: '0',
                            latePiecesField: '24',
                            lateLotsField: '4',
                            percentOnTimePiecesField: '31.43',
                            percentOnTimeLotsField: '50',
                            percentEarlyPiecesField: '0',
                            percentEarlyLotsField: '0',
                            percentLatePiecesField: '68.57',
                            percentLateLotsField: '50',
                            riDeliveryRatingField: '31.43'
                        },
                        grids: [
                            {
                                gridId: "vm.gridContainer",
                                rows: [
                                    {
                                    "Receiver Number": "M1-24816-1",
                                    "Supplier": "1013",
                                    "PO Number": "6996",
                                    "Site Code": "SANTA CLARA-ERS",
                                    "Part Number": "XA1000",
                                    "PO Line Number": "1",
                                    "Status": "On Time",
                                    "Date Received": "4/19/2018 7:06:33 AM",
                                    "Date MRP Needed": "04/20/2018",
                                    "Date Scheduled": "04/19/2018",
                                    "Date Originally Promised": "04/19/2018",
                                    "Date Completed": "",
                                    "Rating Factor": "0",
                                    "Days Early": "0",
                                    "Days Late": "0",
                                    "Quantity Early": "0",
                                    "Quantity Late": "0",
                                    "Lot Quantity": "3",
                                    "Lots Early": "0",
                                    "Lots Late": "0",
                                    "Business Unit": "ORA"
                                    },
                                    {
                                    "Receiver Number": "M1-24816-1",
                                    "Supplier": "1013",
                                    "PO Number": "6996",
                                    "Site Code": "SANTA CLARA-ERS",
                                    "Part Number": "XA1000",
                                    "PO Line Number": "1",
                                    "Status": "On Time",
                                    "Date Received": "4/19/2018 7:06:33 AM",
                                    "Date MRP Needed": "04/20/2018",
                                    "Date Scheduled": "04/19/2018",
                                    "Date Originally Promised": "04/19/2018",
                                    "Date Completed": "",
                                    "Rating Factor": "0",
                                    "Days Early": "0",
                                    "Days Late": "0",
                                    "Quantity Early": "0",
                                    "Quantity Late": "0",
                                    "Lot Quantity": "2",
                                    "Lots Early": "0",
                                    "Lots Late": "0",
                                    "Business Unit": "ORA"
                                    },
                                    {
                                    "Receiver Number": "M1-24816-1",
                                    "Supplier": "1013",
                                    "PO Number": "6996",
                                    "Site Code": "SANTA CLARA-ERS",
                                    "Part Number": "XA1000",
                                    "PO Line Number": "1",
                                    "Status": "On Time",
                                    "Date Received": "4/19/2018 7:06:33 AM",
                                    "Date MRP Needed": "04/20/2018",
                                    "Date Scheduled": "04/19/2018",
                                    "Date Originally Promised": "04/19/2018",
                                    "Date Completed": "",
                                    "Rating Factor": "0",
                                    "Days Early": "0",
                                    "Days Late": "0",
                                    "Quantity Early": "0",
                                    "Quantity Late": "0",
                                    "Lot Quantity": "1",
                                    "Lots Early": "0",
                                    "Lots Late": "0",
                                    "Business Unit": "ORA"
                                    },
                                    {
                                    "Receiver Number": "M1-24816-1",
                                    "Supplier": "1013",
                                    "PO Number": "6996",
                                    "Site Code": "SANTA CLARA-ERS",
                                    "Part Number": "XA1000",
                                    "PO Line Number": "1",
                                    "Status": "On Time",
                                    "Date Received": "4/19/2018 7:06:33 AM",
                                    "Date MRP Needed": "04/20/2018",
                                    "Date Scheduled": "04/19/2018",
                                    "Date Originally Promised": "04/19/2018",
                                    "Date Completed": "",
                                    "Rating Factor": "0",
                                    "Days Early": "0",
                                    "Days Late": "0",
                                    "Quantity Early": "0",
                                    "Quantity Late": "0",
                                    "Lot Quantity": "5",
                                    "Lots Early": "0",
                                    "Lots Late": "0",
                                    "Business Unit": "ORA"
                                    },
                                    {
                                    "Receiver Number": "M1-24823-1",
                                    "Supplier": "1013",
                                    "PO Number": "6995",
                                    "Site Code": "SANTA CLARA-ERS",
                                    "Part Number": "XA1000",
                                    "PO Line Number": "1",
                                    "Status": "2 Days Late",
                                    "Date Received": "4/24/2018 5:08:03 AM",
                                    "Date MRP Needed": "04/20/2018",
                                    "Date Scheduled": "04/17/2018",
                                    "Date Originally Promised": "04/17/2018",
                                    "Date Completed": "",
                                    "Rating Factor": "1",
                                    "Days Early": "0",
                                    "Days Late": "2",
                                    "Quantity Early": "0",
                                    "Quantity Late": "5",
                                    "Lot Quantity": "5",
                                    "Lots Early": "0",
                                    "Lots Late": "1",
                                    "Business Unit": "ORA"
                                    },
                                    {
                                    "Receiver Number": "M1-24823-1",
                                    "Supplier": "1013",
                                    "PO Number": "6995",
                                    "Site Code": "SANTA CLARA-ERS",
                                    "Part Number": "XA1000",
                                    "PO Line Number": "1",
                                    "Status": "2 Days Late",
                                    "Date Received": "4/24/2018 5:08:03 AM",
                                    "Date MRP Needed": "04/20/2018",
                                    "Date Scheduled": "04/17/2018",
                                    "Date Originally Promised": "04/17/2018",
                                    "Date Completed": "",
                                    "Rating Factor": "1",
                                    "Days Early": "0",
                                    "Days Late": "2",
                                    "Quantity Early": "0",
                                    "Quantity Late": "15",
                                    "Lot Quantity": "15",
                                    "Lots Early": "0",
                                    "Lots Late": "1",
                                    "Business Unit": "ORA"
                                    },
                                    {
                                    "Receiver Number": "M1-24823-1",
                                    "Supplier": "1013",
                                    "PO Number": "6995",
                                    "Site Code": "SANTA CLARA-ERS",
                                    "Part Number": "XA1000",
                                    "PO Line Number": "1",
                                    "Status": "2 Days Late",
                                    "Date Received": "4/24/2018 5:08:03 AM",
                                    "Date MRP Needed": "04/20/2018",
                                    "Date Scheduled": "04/17/2018",
                                    "Date Originally Promised": "04/17/2018",
                                    "Date Completed": "",
                                    "Rating Factor": "1",
                                    "Days Early": "0",
                                    "Days Late": "2",
                                    "Quantity Early": "0",
                                    "Quantity Late": "1",
                                    "Lot Quantity": "1",
                                    "Lots Early": "0",
                                    "Lots Late": "1",
                                    "Business Unit": "ORA"
                                    },
                                    {
                                    "Receiver Number": "M1-24823-1",
                                    "Supplier": "1013",
                                    "PO Number": "6995",
                                    "Site Code": "SANTA CLARA-ERS",
                                    "Part Number": "XA1000",
                                    "PO Line Number": "1",
                                    "Status": "2 Days Late",
                                    "Date Received": "4/24/2018 5:08:03 AM",
                                    "Date MRP Needed": "04/20/2018",
                                    "Date Scheduled": "04/17/2018",
                                    "Date Originally Promised": "04/17/2018",
                                    "Date Completed": "",
                                    "Rating Factor": "1",
                                    "Days Early": "0",
                                    "Days Late": "2",
                                    "Quantity Early": "0",
                                    "Quantity Late": "3",
                                    "Lot Quantity": "3",
                                    "Lots Early": "0",
                                    "Lots Late": "1",
                                    "Business Unit": "ORA"
                                    }
                                ]
                            },
                            {
                                gridId: "vm.gridDaysEarlyLate",
                                rows: [
                                    {"Days (Early/Late)":"-1","Scale Factor":"2.1"},
                                    {"Days (Early/Late)":"1","Scale Factor":"1"},
                                    {"Days (Early/Late)":"2","Scale Factor":"1"},
                                    {"Days (Early/Late)":"5","Scale Factor":"1.25"}
                                ]
                            }
                        ] 
                    }
                }
            }
        }
    },
    /*{
        dataName: 'pmr002',
        input: {
            processBy:'bySupplierRadio',
            supplierId:'1013',
            month:'5',
            year:'2018'
        },
        expected: {
            supplierName:'Advanced Network Devices',
                dates: {
                    fromDate: '5/01/2018',
                    toDate: '5/31/2018',
                    dateType: 'dateScheduledRadio',
                    dateRange: 'dateRangeWindowRadio'
                },
            receivingDeliveryTab: {
                fields: {
                    allowableDaysEarlyField: '3',
                    allowableDaysLateField: '3',
                    receivingActivityField: 'R',
                    receivedPiecesField: '109',
                    receivedLotsField: '28',
                    earlyPiecesField: '0',
                    earlyLotsField: '0',
                    latePiecesField: '76',
                    lateLotsField: '16',
                    percentOnTimePiecesField: '30.28',
                    percentOnTimeLotsField: '42.86',
                    percentEarlyPiecesField: '0',
                    percentEarlyLotsField: '0',
                    percentLatePiecesField: '69.72',
                    percentLateLotsField: '57.14',
                    riDeliveryRatingField: '0'
                },
                grids: [
                    {
                        gridId: "vm.gridContainer",
                        rows: [
                            {"Supplier": '1013', "Site Code": 'SANTA CLARA-ERS', "Receiver Number": 'M1-24826-1', "Part Number": 'XA1000', "PO Number": '7001', "PO Line Number": '1', "Status": ' ', "Date Received": '05/25/2018', "Date MRP Needed": '05/31/2018', "Date Scheduled": '05/10/2018', "Date Originally Promised": '05/10/2018', "Date Completed": ' ', "Rating Factor": '1', "Days Early": '0', "Days Late": '8', "Quantity Early": '0', "Quantity Late": '1', "Lot Quantity": '1', "Lots Early": ' ', "Lots Late": ' ', "Business Unit": 'ORA'},
                            {"Supplier": '1013', "Site Code": 'SANTA CLARA-ERS', "Receiver Number": 'M1-24826-1', "Part Number": 'XA1000', "PO Number": '7001', "PO Line Number": '1', "Status": ' ', "Date Received": '05/25/2018', "Date MRP Needed": '05/31/2018', "Date Scheduled": '05/10/2018', "Date Originally Promised": '05/10/2018', "Date Completed": ' ', "Rating Factor": '1', "Days Early": '0', "Days Late": '8', "Quantity Early": '0', "Quantity Late": '1', "Lot Quantity": '1', "Lots Early": ' ', "Lots Late": ' ', "Business Unit": 'ORA'},
                            {"Supplier": '1013', "Site Code": 'SANTA CLARA-ERS', "Receiver Number": 'M1-24826-1', "Part Number": 'XA1000', "PO Number": '7001', "PO Line Number": '1', "Status": ' ', "Date Received": '05/25/2018', "Date MRP Needed": '05/31/2018', "Date Scheduled": '05/10/2018', "Date Originally Promised": '05/10/2018', "Date Completed": ' ', "Rating Factor": '1', "Days Early": '0', "Days Late": '8', "Quantity Early": '0', "Quantity Late": '1', "Lot Quantity": '1', "Lots Early": ' ', "Lots Late": ' ', "Business Unit": 'ORA'},
                            {"Supplier": '1013', "Site Code": 'SANTA CLARA-ERS', "Receiver Number": 'M1-24826-1', "Part Number": 'XA1000', "PO Number": '7001', "PO Line Number": '1', "Status": ' ', "Date Received": '05/25/2018', "Date MRP Needed": '05/31/2018', "Date Scheduled": '05/10/2018', "Date Originally Promised": '05/10/2018', "Date Completed": ' ', "Rating Factor": '1', "Days Early": '0', "Days Late": '8', "Quantity Early": '0', "Quantity Late": '1', "Lot Quantity": '1', "Lots Early": ' ', "Lots Late": ' ', "Business Unit": 'ORA'}
                        ]
                    },
                    {
                        gridId: "vm.gridDaysEarlyLate",
                        rows: [
                            {"Days (Early/Late)":"-1","Scale Factor":"2.1"},
                            {"Days (Early/Late)":"1","Scale Factor":"1"},
                            {"Days (Early/Late)":"2","Scale Factor":"1"},
                            {"Days (Early/Late)":"5","Scale Factor":"1.25"}
                        ]
                    }
                ]
            }
        }
    },
    {
        dataName: 'pmr003',
        input: {
            processBy:'bySupplierRadio',
            supplierId:'14',
            month:'5',
            year:'2018'
        },
        expected: {
            supplierName:'MJK Aero 1',
            dates: {
                fromDate: '5/01/2018',
                toDate: '5/31/2018',
                dateType: 'dateScheduledRadio',
                dateRange: 'dateRangeWindowRadio'
            },
            receivingDeliveryTab: {
                fields: {
                    allowableDaysEarlyField: '3',
                    allowableDaysLateField: '3',
                    receivingActivityField: 'N',
                    receivedPiecesField: '0',
                    receivedLotsField: '0',
                    earlyPiecesField: '0',
                    earlyLotsField: '0',
                    latePiecesField: '0',
                    lateLotsField: '0',
                    percentOnTimePiecesField: '0',
                    percentOnTimeLotsField: '0',
                    percentEarlyPiecesField: '0',
                    percentEarlyLotsField: '0',
                    percentLatePiecesField: '0',
                    percentLateLotsField: '0',
                    riDeliveryRatingField: '0'
                },
                grids: [
                    {
                        gridId: "vm.gridContainer",
                        rows: "No data"
                    },
                    {
                        gridId: "vm.gridDaysEarlyLate",
                        rows: [
                            {"Days (Early/Late)":"-1","Scale Factor":"2.1"},
                            {"Days (Early/Late)":"1","Scale Factor":"1"},
                            {"Days (Early/Late)":"2","Scale Factor":"1"},
                            {"Days (Early/Late)":"5","Scale Factor":"1.25"}
                        ]                
                    }
                ] 
            }
        }
    }, */
    {
        dataName: 'pmr004',
        input: {
            processBy:'byPartNumberRadio',
            supplierId:'1013',
            partNumber:'XA1000',
            month:'2',
            year:'2018'
        },
        expected: {
            processMonthlyResults: {
                fields: {
                    supplierBySupplierField: '1013',
                    supplierDescriptionByPartNumberField: 'Advanced Network Devices',
                    distributionGroupField: '',
                    partNumberField: 'XA1000',
                    monthField: '2',
                    yearField: '2018',
                    fromDateField: '2/01/2018',
                    toDateField: '2/28/2018'
                },
                radios: {
                    bySupplierRadio: null,
                    byPartNumberRadio: 'true',
                    byCommodityCodeRadio: null
                },
                tabs: {
                    receivingDelivery: {
                        fields: {
                            allowableDaysEarlyField: '3',
                            allowableDaysLateField: '3',
                            receivingActivityField: 'R',
                            receivedPiecesField: '10',
                            receivedLotsField: '1',
                            earlyPiecesField: '0',
                            earlyLotsField: '0',
                            latePiecesField: '0',
                            lateLotsField: '0',
                            percentOnTimePiecesField: '100',
                            percentOnTimeLotsField: '100',
                            percentEarlyPiecesField: '0',
                            percentEarlyLotsField: '0',
                            percentLatePiecesField: '0',
                            percentLateLotsField: '0',
                            riDeliveryRatingField: '100'
                        },
                        radios: {
                            dateScheduledRadio: 'true',
                            datePromisedRadio: null,
                            dateMrpNeededRadio: null,
                            dateRangeWindowRadio: 'true',
                            dateRangeScaleRadio: null
                        },
                        grids: [
                            {
                                gridId: "vm.gridContainer",
                                rows: [
                                    {
                                      "Receiver Number": "M1-24779-1",
                                      "Supplier": "1013",
                                      "Site Code": "FRESNO",
                                      "Part Number": "XA1000",
                                      "PO Number": "6962",
                                      "PO Line Number": "1",
                                      "Status": "On Time",
                                      "Date Received": "2/26/2018 5:38:35 AM",
                                      "Date MRP Needed": "03/08/2018",
                                      "Date Scheduled": "02/28/2018",
                                      "Date Originally Promised": "02/28/2018",
                                      "Date Completed": " ",
                                      "Rating Factor": "0",
                                      "Days Early": "0",
                                      "Days Late": "0",
                                      "Quantity Early": "0",
                                      "Quantity Late": "0",
                                      "Lot Quantity": "10",
                                      "Lots Early": "0",
                                      "Lots Late": "0",
                                      "Business Unit": "ORA"
                                    }
                                   ]
                            },
                            {
                                gridId: "vm.gridDaysEarlyLate",
                                rows: [
                                    {"Days (Early/Late)":"-1","Scale Factor":"2.1"},
                                    {"Days (Early/Late)":"1","Scale Factor":"1"},
                                    {"Days (Early/Late)":"2","Scale Factor":"1"},
                                    {"Days (Early/Late)":"5","Scale Factor":"1.25"}
                                ]                
                            }
                        ] 
                    },
                    receivingQuality: {
                        checkboxes: {
                            baseQualityRatingsCheckbox: "false"
                        },
                        fields: {
                            receivingActivityField: "R",
                            acceptedPiecesField: "0",
                            acceptedLotsField: "0",
                            rejectedPiecesField: "0",
                            rejectedLotsField: "0",
                            percentAcceptedPiecesField: "0",
                            percentAcceptedLotsField: "0",
                            riQualityRatingField: "100"
                        },
                        grids: [
                            {
                                gridId: "vm.gridContainer",
                                rows: "No data"
                            }
                        ]
                    }
                }
            }
        }
    }
]