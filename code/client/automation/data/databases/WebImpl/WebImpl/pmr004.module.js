//PMR004
'use strict';
module.exports = {
    dataSet: "PMR004",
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
                            gridId: "receivingDeliveryGrid",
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
                            gridId: "daysEarlyLateGrid",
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
                            gridId: "receivingQualityGrid",
                            rows: "No data"
                        }
                    ]
                },
                poDelivery: {
                    radios: {
                        dateScheduledRadio: null,
                        datePromisedRadio: 'true',
                        dateMrpNeededRadio: null,
                        dateRangeWindowRadio: 'true',
                        dateRangeScaleRadio: null
                    },
                    fields: {
                        poLineRatingField: "0"
                    }
                },
                correctiveAction: {
                    fields: {
                        correctiveActionsField: "0",
                        lateActionsField: "0",
                        lateResponsesField: "0",
                        lateTasksField: "",
                        totalCaPenaltyField: "0",
                        trueCaRatingField: "100",
                        finalCaRatingField: "100",
                        perCorrectiveActionField: "5",
                        perLateActionField: "15",
                        perLateResponseField: "10"
                    },
                    checkboxes: {
                        includeLateCheckbox: ""
                    },
                    grids: [
                        {
                            gridId: "correctiveActionGrid",
                            rows: "No data"
                        }
                    ]
                },
                nonconformance: {
                    fields: {
                        nonconformanceActivityField: 'R',
                        piecesRatedField: '0',
                        lotsRatedField: '0',
                        trueNcRatingField: '0',
                        finalNcRatingField: '0',
                        piecesField: '100',
                        lotsField: ''
                    },
                    checkboxes: {
                        useNcScaleFactorsCheckbox: 'false'
                    },
                    grids: [
                        {
                            gridId: "nonconformanceGrid",
                            rows: "No data"
                        },
                        {
                            gridId: "scaleFactorGrid",
                            rows: [
                                {"NC Disposition":"TST","Scale Factor":"2"}
                            ]
                        }
                    ]
                },
                qualitative: {
                    fields: {
                        qualitativeRatingField: "93.4"
                    }
                },
                oneMonth: {
                    fields: {
                        riQualityRatingResultField: "",
                        riQualityRatingQualitySettingsField: "",
                        riQualityRatingQualityRatingField: "",
                        //These next two fields are always filled with "--":
                        riQualityRatingDeliverySettingsField: "--",
                        riQualityRatingDeliveryRatingField: "--",
                        riQualityRatingOverallSettingsField: "",
                        riQualityRatingOverallRatingField: "",

                        //RI Delivery Rating row
                        riDeliveryRatingResultField: "",
                        //These next two fields are always filled with "--":
                        riDeliveryRatingQualitySettingsField: "--",
                        riDeliveryRatingQualityRatingField: "--",
                        riDeliveryRatingDeliverySettingsField: "",
                        riDeliveryRatingDeliveryRatingField: "",
                        riDeliveryRatingOverallSettingsField: "",
                        riDeliveryRatingOverallRatingField: "",

                        //PO Delivery row
                        poDeliveryResultField: "",
                        //These next two fields are always filled with "--":
                        poDeliveryQualitySettingsField: "--",
                        poDeliveryQualityRatingField: "--",
                        poDeliveryDeliverySettingsField: "",
                        poDeliveryDeliveryRatingField: "",
                        poDeliveryOverallSettingsField: "",
                        poDeliveryOverallRatingField: "",

                        //Final NC Rating row
                        finalNcRatingResultField: "",
                        finalNcRatingQualitySettingsField: "",
                        finalNcRatingQualityRatingField: "",
                        //These next two fields are always filled with "--":
                        finalNcRatingDeliverySettingsField: "--",
                        finalNcRatingDeliveryRatingField: "--",
                        finalNcRatingOverallSettingsField: "",
                        finalNcRatingOverallRatingField: "",

                        //Final CA Rating row
                        finalCaRatingResultField: "",
                        finalCaRatingQualitySettingsField: "",
                        finalCaRatingQualityRatingField: "",
                        //These next two fields are always filled with "--":
                        finalCaRatingDeliverySettingsField: "--",
                        finalCaRatingDeliveryRatingField: "--",
                        finalCaRatingOverallSettingsField: "",
                        finalCaRatingOverallRatingField: "",

                        //Qualitative Analysis Rating row
                        qualitativeAnalysisRatingResultField: "",
                        qualitativeAnalysisRatingQualitySettingsField: "",
                        qualitativeAnalysisRatingQualityRatingField: "",
                        //These next two fields are always filled with "--":
                        qualitativeAnalysisRatingDeliverySettingsField: "--",
                        qualitativeAnalysisRatingDeliveryRatingField: "--",
                        qualitativeAnalysisRatingOverallSettingsField: "",
                        qualitativeAnalysisRatingOverallRatingField: "",

                        qualityOneMonthField: "",
                        deliveryOneMonthField: "",
                        overallOneMonthField: "",

                        //Current Monthly Activity
                        purchasingActivityField: "",
                        receivingActivityField: "",
                        nonconformanceActivityField: ""
                    }
                }
            }
        }
    }
}