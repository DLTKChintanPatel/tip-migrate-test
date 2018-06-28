//PMR003
'use strict';
module.exports = {
      dataSet: "PMR003",
      input: {
          processBy:'bySupplierRadio',
          supplierId:'5037',
          month:'3',
          year:'2018'
      },
      expected: {
          processMonthlyResults: {
              fields: {
                  supplierBySupplierField: '5037',
                  supplierDescriptionBySupplierField: '3M Health Care',
                  distributionGroupField: '',
                  monthField: '3',
                  yearField: '2018',
                  fromDateField: '3/01/2018',
                  toDateField: '3/31/2018'
              },
              radios: {
                  bySupplierRadio: 'true',
                  byPartNumberRadio: null,
                  byCommodityCodeRadio: null
              },
              tabs: {
                  receivingDelivery: {
                      fields: {
                          allowableDaysEarlyField: '',
                          allowableDaysLateField: '',
                          receivingActivityField: 'R',
                          receivedPiecesField: '120',
                          receivedLotsField: '24',
                          earlyPiecesField: '15',
                          earlyLotsField: '3',
                          latePiecesField: '20',
                          lateLotsField: '2',
                          percentOnTimePiecesField: '70.83',
                          percentOnTimeLotsField: '79.17',
                          percentEarlyPiecesField: '12.5',
                          percentEarlyLotsField: '12.5',
                          percentLatePiecesField: '16.67',
                          percentLateLotsField: '8.33',
                          riDeliveryRatingField: '70.83'
                      },
                      radios: {
                        dateScheduledRadio: null,
                        datePromisedRadio: 'true',
                        dateMrpNeededRadio: null,
                        dateRangeWindowRadio: null,
                        dateRangeScaleRadio: 'true'
                      },
                      grids: {
                        //Issues with converting exported data from Tip Legacy App; need to fix before I can add the grid here.
                        //   receivingDeliveryGrid: [],
                          daysEarlyLateGrid: [
                                  {"Days (Early/Late)":"-20","Scale Factor":"2"},
                                  {"Days (Early/Late)":"-10","Scale Factor":"1.5"},
                                  {"Days (Early/Late)":"-5","Scale Factor":"1.2"},
                                  {"Days (Early/Late)":"5","Scale Factor":"1.2"},
                                  {"Days (Early/Late)":"10","Scale Factor":"1.5"},
                                  {"Days (Early/Late)":"20","Scale Factor":"2"}

                              ]
                          }
                  },
                  receivingQuality: {
                      checkboxes: {
                          baseQualityRatingsCheckbox: "false"
                      },
                      fields: {
                          receivingActivityField: "R",
                          acceptedPiecesField: "43",
                          acceptedLotsField: "5",
                          rejectedPiecesField: "4",
                          rejectedLotsField: "1",
                          percentAcceptedPiecesField: "91.49",
                          percentAcceptedLotsField: "83.33",
                          riQualityRatingField: "91.49"
                      },
                      grids: {
                            //Issues converting table data; need to fix before including it here.
                            //   receivingQualityGrid: []
                          }
                  },
                  poDelivery: {
                    //   fields: {
                    //       allowableDaysEarlyField: "5",
                    //       allowableDaysLateField: "2",
                    //       purchasingActivityField: "P",
                    //       orderedPiecesField: "4163498.8",
                    //       onTimePiecesField: "33",
                    //       outstandingPiecesField: "4163389.8",
                    //       earlyPiecesField: "0",
                    //       latePiecesField: "76",
                    //       percentOnTimePiecesField: "30.28",
                    //       percentOutstandingPiecesField: "100",
                    //       percentEarlyPiecesField: "0",
                    //       percentLatePiecesField: "69.72",
                    //       poLineRatingField: "0"
                    //   },
                    //   radios: {
                    //     dateScheduledRadio: null,
                    //     datePromisedRadio: 'true',
                    //     dateMrpNeededRadio: null,
                    //     dateRangeWindowRadio: 'true',
                    //     dateRangeScaleRadio: null
                    //   },
                    //   grids: {
                    //       poDeliveriesGrid: [],
                    //       daysEarlyLateGrid: [
                    //               {"Days (Early/Late)":"-20","Scale Factor":"2.1"},
                    //               {"Days (Early/Late)":"-5","Scale Factor":"1.5"},
                    //               {"Days (Early/Late)":"-1","Scale Factor":"1.2"},
                    //               {"Days (Early/Late)":"1","Scale Factor":"1"},
                    //               {"Days (Early/Late)":"2","Scale Factor":"1.3"},
                    //               {"Days (Early/Late)":"5","Scale Factor":"1.5"},
                    //               {"Days (Early/Late)":"10","Scale Factor":"2"},
                    //               {"Days (Early/Late)":"20","Scale Factor":"2.5"},
                    //               {"Days (Early/Late)":"30","Scale Factor":"3"},
                    //               {"Days (Early/Late)":"40","Scale Factor":"4"}
                    //           ]
                    //       }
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
                    grids: {
                            correctiveActionGrid: []
                        }
                },
                nonconformance: {
                    fields: {
                        nonconformanceActivityField: 'R',
                        piecesRatedField: '2',
                        lotsRatedField: '1.5',
                        trueNcRatingField: '95.74',
                        finalNcRatingField: '95.74',
                        piecesField: '100',
                        lotsField: ''
                    },
                    checkboxes: {
                        useNcScaleFactorsCheckbox: 'false'
                    },
                    grids: {
                        nonconformanceGrid: [
                            {
                              "Rating Type": "P",
                              "NC Number": "NJ00000681",
                              "Supplier": "5037",
                              "Site Code": "3M MAIN",
                              "Letter/Line": "A1",
                              "Disposition": "ACT",
                              "Line Qty": "1",
                              "Pieces Rated": "1",
                              "Lots Rated": "1",
                              "Lot Qty": "1",
                              "Quantity Nonconforming": "1",
                              "Cause Code": "CC",
                              "Status": "WCL",
                              "Part Number": "JDJ106",
                              "Date Dispositioned": "3/2/2018",
                              "Date Closed": "0:00:00",
                              "Type": "NJ",
                              "Type Revision": "22",
                              "Date Approved": "3/2/2018",
                              "Business Unit": "ORA"
                            },
                            {
                              "Rating Type": "P",
                              "NC Number": "NJ00000863",
                              "Supplier": "5037",
                              "Site Code": "3M MAIN",
                              "Letter/Line": "A1",
                              "Disposition": "ACT",
                              "Line Qty": "1",
                              "Pieces Rated": "1",
                              "Lots Rated": "0.5",
                              "Lot Qty": "2",
                              "Quantity Nonconforming": "1",
                              "Cause Code": "TST",
                              "Status": "CLS",
                              "Part Number": "JDJ101",
                              "Date Dispositioned": "3/28/2018",
                              "Date Closed": "3/28/2018",
                              "Type": "NJ",
                              "Type Revision": "25",
                              "Date Approved": "3/28/2018",
                              "Business Unit": "ORA"
                            }
                           ],
                        scaleFactorGrid: []
                        }
                },
                // qualitative: {
                //     fields: {
                //         qualitativeRatingField: "93.4"
                //     }
                // },
                oneMonth: {
                    fields: {
                        riQualityRatingResultField: "91.49",
                        riQualityRatingQualitySettingsField: "10",
                        riQualityRatingQualityRatingField: "9.15",
                        //These next two fields are always filled with "--":
                        riQualityRatingDeliverySettingsField: "--",
                        riQualityRatingDeliveryRatingField: "--",
                        riQualityRatingOverallSettingsField: "10",
                        riQualityRatingOverallRatingField: "9.15",

                        //RI Delivery Rating row
                        riDeliveryRatingResultField: "70.83",
                        //These next two fields are always filled with "--":
                        riDeliveryRatingQualitySettingsField: "--",
                        riDeliveryRatingQualityRatingField: "--",
                        riDeliveryRatingDeliverySettingsField: "",
                        riDeliveryRatingDeliveryRatingField: "",
                        riDeliveryRatingOverallSettingsField: "60",
                        riDeliveryRatingOverallRatingField: "42.5",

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
                        //Two NC Rating rows in legacy; using Receiving row
                        finalNcRatingResultField: "100",
                        finalNcRatingQualitySettingsField: "80",
                        finalNcRatingQualityRatingField: "80",
                        //These next two fields are always filled with "--":
                        finalNcRatingDeliverySettingsField: "--",
                        finalNcRatingDeliveryRatingField: "--",
                        finalNcRatingOverallSettingsField: "50",
                        finalNcRatingOverallRatingField: "50",

                        //Final CA Rating row
                        finalCaRatingResultField: "100",
                        finalCaRatingQualitySettingsField: "20",
                        finalCaRatingQualityRatingField: "20",
                        //These next two fields are always filled with "--":
                        finalCaRatingDeliverySettingsField: "--",
                        finalCaRatingDeliveryRatingField: "--",
                        finalCaRatingOverallSettingsField: "5",
                        finalCaRatingOverallRatingField: "5",

                        //Qualitative Analysis Rating row
                        qualitativeAnalysisRatingResultField: "",
                        qualitativeAnalysisRatingQualitySettingsField: "",
                        qualitativeAnalysisRatingQualityRatingField: "",
                        //These next two fields are always filled with "--":
                        qualitativeAnalysisRatingDeliverySettingsField: "--",
                        qualitativeAnalysisRatingDeliveryRatingField: "--",
                        qualitativeAnalysisRatingOverallSettingsField: "",
                        qualitativeAnalysisRatingOverallRatingField: "",

                        qualityOneMonthField: "109.15",
                        deliveryOneMonthField: "",
                        overallOneMonthField: "106.65",

                        //Current Monthly Activity
                        purchasingActivityField: "",
                        receivingActivityField: "R",
                        nonconformanceActivityField: ""
                    }
                },
                  threeMonth: {
                    fields: {
                        riQualityRatingResultField: "98.65",
                        riQualityRatingQualitySettingsField: "10",
                        riQualityRatingQualityRatingField: "9.87",
                        //These next two fields are always filled with "--":
                        riQualityRatingDeliverySettingsField: "--",
                        riQualityRatingDeliveryRatingField: "--",
                        riQualityRatingOverallSettingsField: "10",
                        riQualityRatingOverallRatingField: "9.87",

                        //RI Delivery Rating row
                        riDeliveryRatingResultField: "99.73",
                        //These next two fields are always filled with "--":
                        riDeliveryRatingQualitySettingsField: "--",
                        riDeliveryRatingQualityRatingField: "--",
                        riDeliveryRatingDeliverySettingsField: "",
                        riDeliveryRatingDeliveryRatingField: "",
                        riDeliveryRatingOverallSettingsField: "60",
                        riDeliveryRatingOverallRatingField: "59.84",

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
                        //Two NC Rating rows in legacy; using Receiving row
                        finalNcRatingResultField: "0",
                        finalNcRatingQualitySettingsField: "80",
                        finalNcRatingQualityRatingField: "0",
                        //These next two fields are always filled with "--":
                        finalNcRatingDeliverySettingsField: "--",
                        finalNcRatingDeliveryRatingField: "--",
                        finalNcRatingOverallSettingsField: "50",
                        finalNcRatingOverallRatingField: "0",

                        //Final CA Rating row
                        finalCaRatingResultField: "100",
                        finalCaRatingQualitySettingsField: "20",
                        finalCaRatingQualityRatingField: "20",
                        //These next two fields are always filled with "--":
                        finalCaRatingDeliverySettingsField: "--",
                        finalCaRatingDeliveryRatingField: "--",
                        finalCaRatingOverallSettingsField: "5",
                        finalCaRatingOverallRatingField: "5",

                        //Qualitative Analysis Rating row
                        qualitativeAnalysisRatingResultField: "",
                        qualitativeAnalysisRatingQualitySettingsField: "",
                        qualitativeAnalysisRatingQualityRatingField: "",
                        //These next two fields are always filled with "--":
                        qualitativeAnalysisRatingDeliverySettingsField: "--",
                        qualitativeAnalysisRatingDeliveryRatingField: "--",
                        qualitativeAnalysisRatingOverallSettingsField: "",
                        qualitativeAnalysisRatingOverallRatingField: "",

                      qualityThreeMonthField: "29.87",
                      deliveryThreeMonthField: "",
                      overallThreeMonthField: "74.7"
                    }
                  },
                  sixMonth: {
                    fields: {
                        riQualityRatingResultField: "99.36",
                        riQualityRatingQualitySettingsField: "10",
                        riQualityRatingQualityRatingField: "9.94",
                        //These next two fields are always filled with "--":
                        riQualityRatingDeliverySettingsField: "--",
                        riQualityRatingDeliveryRatingField: "--",
                        riQualityRatingOverallSettingsField: "10",
                        riQualityRatingOverallRatingField: "9.94",

                        //RI Delivery Rating row
                        riDeliveryRatingResultField: "98.78",
                        //These next two fields are always filled with "--":
                        riDeliveryRatingQualitySettingsField: "--",
                        riDeliveryRatingQualityRatingField: "--",
                        riDeliveryRatingDeliverySettingsField: "",
                        riDeliveryRatingDeliveryRatingField: "",
                        riDeliveryRatingOverallSettingsField: "60",
                        riDeliveryRatingOverallRatingField: "59.27",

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
                        //Two NC Rating rows in legacy; using Receiving row
                        finalNcRatingResultField: "33.7",
                        finalNcRatingQualitySettingsField: "80",
                        finalNcRatingQualityRatingField: "26.96",
                        //These next two fields are always filled with "--":
                        finalNcRatingDeliverySettingsField: "--",
                        finalNcRatingDeliveryRatingField: "--",
                        finalNcRatingOverallSettingsField: "50",
                        finalNcRatingOverallRatingField: "16.85",

                        //Final CA Rating row
                        finalCaRatingResultField: "100",
                        finalCaRatingQualitySettingsField: "20",
                        finalCaRatingQualityRatingField: "20",
                        //These next two fields are always filled with "--":
                        finalCaRatingDeliverySettingsField: "--",
                        finalCaRatingDeliveryRatingField: "--",
                        finalCaRatingOverallSettingsField: "5",
                        finalCaRatingOverallRatingField: "5",

                        //Qualitative Analysis Rating row
                        qualitativeAnalysisRatingResultField: "",
                        qualitativeAnalysisRatingQualitySettingsField: "",
                        qualitativeAnalysisRatingQualityRatingField: "",
                        //These next two fields are always filled with "--":
                        qualitativeAnalysisRatingDeliverySettingsField: "--",
                        qualitativeAnalysisRatingDeliveryRatingField: "--",
                        qualitativeAnalysisRatingOverallSettingsField: "",
                        qualitativeAnalysisRatingOverallRatingField: "",

                      qualitySixMonthField: "56.9",
                      deliverySixMonthField: "",
                      overallSixMonthField: "91.05"
                    }
                  },
                  twelveMonth: {
                    fields: {
                        riQualityRatingResultField: "99.38",
                        riQualityRatingQualitySettingsField: "10",
                        riQualityRatingQualityRatingField: "9.94",
                        //These next two fields are always filled with "--":
                        riQualityRatingDeliverySettingsField: "--",
                        riQualityRatingDeliveryRatingField: "--",
                        riQualityRatingOverallSettingsField: "10",
                        riQualityRatingOverallRatingField: "9.94",

                        //RI Delivery Rating row
                        riDeliveryRatingResultField: "98.63",
                        //These next two fields are always filled with "--":
                        riDeliveryRatingQualitySettingsField: "--",
                        riDeliveryRatingQualityRatingField: "--",
                        riDeliveryRatingDeliverySettingsField: "",
                        riDeliveryRatingDeliveryRatingField: "",
                        riDeliveryRatingOverallSettingsField: "60",
                        riDeliveryRatingOverallRatingField: "59.18",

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
                        //Two NC Rating rows in legacy; using Receiving row
                        finalNcRatingResultField: "33.85",
                        finalNcRatingQualitySettingsField: "80",
                        finalNcRatingQualityRatingField: "27.08",
                        //These next two fields are always filled with "--":
                        finalNcRatingDeliverySettingsField: "--",
                        finalNcRatingDeliveryRatingField: "--",
                        finalNcRatingOverallSettingsField: "50",
                        finalNcRatingOverallRatingField: "16.93",

                        //Final CA Rating row
                        finalCaRatingResultField: "100",
                        finalCaRatingQualitySettingsField: "20",
                        finalCaRatingQualityRatingField: "20",
                        //These next two fields are always filled with "--":
                        finalCaRatingDeliverySettingsField: "--",
                        finalCaRatingDeliveryRatingField: "--",
                        finalCaRatingOverallSettingsField: "5",
                        finalCaRatingOverallRatingField: "5",

                        //Qualitative Analysis Rating row
                        qualitativeAnalysisRatingResultField: "",
                        qualitativeAnalysisRatingQualitySettingsField: "",
                        qualitativeAnalysisRatingQualityRatingField: "",
                        //These next two fields are always filled with "--":
                        qualitativeAnalysisRatingDeliverySettingsField: "--",
                        qualitativeAnalysisRatingDeliveryRatingField: "--",
                        qualitativeAnalysisRatingOverallSettingsField: "",
                        qualitativeAnalysisRatingOverallRatingField: "",

                      qualityTwelveMonthField: "57.02",
                      deliveryTwelveMonthField: "",
                      overallTwelveMonthField: "91.04"
                    }
                  }
              }
          }
      }
  }