// LINT_TAG CD094F9D8D38BC54934F09EF263989D92AD530D88986D2072D4CA634E13EAB38
'use strict';
import $log from 'hlog';

class SfeDashboardService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getOperatorStatus(params) {
        return this.dataService.getOperatorStatus(params).then(result => result.data);
    }

    reorderDashboardTrendRows(params) {
        return this.dataservice.reorderDashboardTrendRows(params).then(result => result.data);
    }
    getOperatorStatusGridColumns(self) {
        var lang = self.vari[0];
        let thisSvc = this;
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'operator',
                "caption":   lang.OPERATOR_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang.OPERATION_CODE
            },
            {
            "alignment":    'center',
            "dataField":    'operationStatus',
            "caption":      lang.OPERATION_STATUS,
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrderDesc',
                "caption":   lang.STEP_ORDER_DESC
            },
            {
                "alignment":    'center',
                "dataField":    'workOrder',
                "caption":      lang.WORK_ORDER,
                "cellTemplate": (container, options) => {
                    container.append(options.data.workOrderCount);
                    if (options.data.workOrderCount > 0) {
                        $('<i/>')
                            .addClass('glyphicon glyphicon-info-sign pull-right')
                            .attr('style', 'cursor: pointer')
                            .click(function () {
                                let navigateToState = 'app.workinstruction.workinstructionquery';
                                options.data.menuAccessMap = 'SFEfrmSfeWorkInstructions822';
                                thisSvc.navigateToScreen(self, options.data.businessUnit, navigateToState, options.data);
                                // self.onWorkOrderClick(options.data);
                            })
                            .appendTo(container);
                    }
                }
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'clockOn',
                "caption":   lang.CLOCK_ON
            },
            {
                "alignment": 'center',
                "dataField": 'clockOff',
                "caption":   lang.CLOCK_OFF
            },
            {
                "alignment": 'center',
                "dataField": 'duration',
                "caption":   lang.DURATION
            },
            {
                "alignment": 'center',
                "dataField": 'operationHours',
                "caption":   lang.STANDARD
            },
            {
                "alignment": 'center',
                "dataField": 'percentageConsumed',
                "caption":   lang.PERCENTAGE_CONSUMED
            },

            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "caption":   lang.STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'sub_step_order',
                "caption":   lang.SUB_STEP_ORDER
            }

        ];
        return columns;
    }

    getTrendGridColumns(self) {
        var lang = self.vari[0];
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'displayOrder',
                "caption":   lang.DISPLAY_ORDER
            },
            {
                "alignment":    'center',
                "dataField":    'description',
                "caption":      lang.DESCRIPTION,
                "cellTemplate": (container, options) => {
                    if (options.data.description) {
                        container.append(`${options.data.description} `);
                    } else {
                        container.append(`${""} `);
                    }
                    if (options.data.isDefined == "T" || (options.data.drillDownTable != null && options.data.drillDownTable != "")) {
                        container.append(self.$compile(`<i class="glyphicon glyphicon-info-sign pull-right show-pointer" ng-click="vm.drillDownClicked(${options.rowIndex})"></i>`)(self.$scope));
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'value',
                "caption":      lang.VALUE_ELEMENT,
                "cellTemplate": function (container, options) {
                    // container[0].innerText = Number(options.data.measure).toFixed(options.data.minimumDecimalPrecision == null ? 2 : options.data.minimumDecimalPrecision);
                    container[0].innerText = options.data.value;
                    if ((options.data.alertLow != null && options.data.value < options.data.alertLow)
                        || (options.data.alertHigh != null && options.data.value > options.data.alertHigh)) {
                        container.addClass('tip-red-background');
                    } else if ((options.data.alarmLow != null && options.data.value < options.data.alarmLow)
                    || (options.data.alarmHigh != null && options.data.value > options.data.alarmHigh))  {
                        container.addClass('tip-yellow-background');
                    }
                }
            },
            {
                "alignment": 'center',
                "dataField": 'alertHigh',
                "caption":   lang.HIGH_ALERT
            },
            {
                "alignment": 'center',
                "dataField": 'alertLow',
                "caption":   lang.LOW_ALERT
            },
            {
                "alignment": 'center',
                "dataField": 'alarmHigh',
                "caption":   lang.HIGH_ALARM
            },
            {
                "alignment": 'center',
                "dataField": 'alarmLow',
                "caption":   lang.LOW_ALERM
            },
            {
                "alignment": 'center',
                "dataField": 'slope',
                "caption":   lang.SLOPE
            },
            {
                "alignment":    'center',
                "dataField":    'trend',
                "caption":      lang.TREND,
                "cellTemplate": (container, options) => {
                    if (options.data.trendHigh != null && options.data.slope > options.data.trendHigh) {
                        container.append('<i class="glyphicon glyphicon-arrow-up"></i>');
                    } else if (options.data.trendLow != null && options.data.slope < options.data.trendLow) {
                        container.append('<i class="glyphicon glyphicon-arrow-down"></i>');
                    } else if (options.data.trendLow != null && options.data.trendHigh != null) {
                        container.append('<i style="font-size: 18px" class="glyphicon glyphicon-resize-horizontal"></i>');
                    }
                }
            },
            {
                "alignment": 'center',
                "dataField": 'itemId',
                "caption":   lang.ITEM_ID
            },
            {
                "alignment": 'center',
                "dataField": 'trendHigh',
                "caption":   lang.TREND_HIGH
            },
            {
                "alignment": 'center',
                "dataField": 'trendLow',
                "caption":   lang.TREND_LOW
            },
            {
                "alignment": 'center',
                "dataField": 'drillDownTable',
                "caption":   lang.DRILL_DOWN_TABLE
            },
            {
                "alignment":          'center',
                "dataField":          'emailOnAlertHigh',
                "caption":            lang.HIGH_ALERT_EMAIL,
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = data.emailOnAlertHigh == 'T' ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'emailOnAlertLow',
                "caption":            lang.LOW_ALERT_EMAIL,
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = data.emailOnAlertLow == 'T' ? true : false;
                    return cellvalue;
                }
            }
        ];
        return columns;
    }

    getDashboardTrendData(params) {
        return this.dataservice.getDashboardTrendData(params).then(result => result.data);
    }

    getTrendGridColumns(self) {
        var lang = self.vari[0];
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'displayOrder',
                "caption":   lang.DISPLAY_ORDER
            },
            {
                "alignment":    'center',
                "dataField":    'description',
                "caption":      lang.DESCRIPTION,
                "cellTemplate": (container, options) => {
                    if (options.data.description) {
                        container.append(`${options.data.description} `);
                    } else {
                        container.append(`${""} `);
                    }
                    if (options.data.isDefined == "T" || (options.data.drillDownTable != null && options.data.drillDownTable != "")) {
                        container.append(self.$compile(`<i class="glyphicon glyphicon-info-sign pull-right show-pointer" ng-click="vm.drillDownClicked(${options.rowIndex})"></i>`)(self.$scope));
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'value',
                "caption":      lang.VALUE_ELEMENT,
                "cellTemplate": function (container, options) {
                    // container[0].innerText = Number(options.data.measure).toFixed(options.data.minimumDecimalPrecision == null ? 2 : options.data.minimumDecimalPrecision);
                    container[0].innerText = options.data.value;
                    if ((options.data.alertLow != null && options.data.value < options.data.alertLow)
                        || (options.data.alertHigh != null && options.data.value > options.data.alertHigh)) {
                        container.addClass('tip-red-background');
                    } else if ((options.data.alarmLow != null && options.data.value < options.data.alarmLow)
                    || (options.data.alarmHigh != null && options.data.value > options.data.alarmHigh))  {
                        container.addClass('tip-yellow-background');
                    }
                }
            },
            {
                "alignment": 'center',
                "dataField": 'alertHigh',
                "caption":   lang.HIGH_ALERT
            },
            {
                "alignment": 'center',
                "dataField": 'alertLow',
                "caption":   lang.LOW_ALERT
            },
            {
                "alignment": 'center',
                "dataField": 'alarmHigh',
                "caption":   lang.HIGH_ALARM
            },
            {
                "alignment": 'center',
                "dataField": 'alarmLow',
                "caption":   lang.LOW_ALERM
            },
            {
                "alignment": 'center',
                "dataField": 'slope',
                "caption":   lang.SLOPE
            },
            {
                "alignment":    'center',
                "dataField":    'trend',
                "caption":      lang.TREND,
                "cellTemplate": (container, options) => {
                    if (options.data.trendHigh != null && options.data.slope > options.data.trendHigh) {
                        container.append('<i class="glyphicon glyphicon-arrow-up"></i>');
                    } else if (options.data.trendLow != null && options.data.slope < options.data.trendLow) {
                        container.append('<i class="glyphicon glyphicon-arrow-down"></i>');
                    } else if (options.data.trendLow != null && options.data.trendHigh != null) {
                        container.append('<i style="font-size: 18px" class="glyphicon glyphicon-resize-horizontal"></i>');
                    }
                }
            },
            {
                "alignment": 'center',
                "dataField": 'itemId',
                "caption":   lang.ITEM_ID
            },
            {
                "alignment": 'center',
                "dataField": 'trendHigh',
                "caption":   lang.TREND_HIGH
            },
            {
                "alignment": 'center',
                "dataField": 'trendLow',
                "caption":   lang.TREND_LOW
            },
            {
                "alignment": 'center',
                "dataField": 'drillDownTable',
                "caption":   lang.DRILL_DOWN_TABLE
            },
            {
                "alignment":          'center',
                "dataField":          'emailOnAlertHigh',
                "caption":            lang.HIGH_ALERT_EMAIL,
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = data.emailOnAlertHigh == 'T' ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'emailOnAlertLow',
                "caption":            lang.LOW_ALERT_EMAIL,
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = data.emailOnAlertLow == 'T' ? true : false;
                    return cellvalue;
                }
            }
        ];
        return columns;
    }

    // getOperatorStatusGridColumnsAppr(self) {
    //     var lang = self.vari[0];
    //     let thisSvc = this;
    //     let columns = [
    //         {
    //             "alignment": 'center',
    //             "dataField": 'groupName',
    //             "caption":   lang.DESCRIPTION
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'approvalGroup',
    //             "caption":   lang.APPROVAL_GROUP
    //         },
    //         {
    //             "alignment":    'center',
    //             "dataField":    'workOrder',
    //             "caption":      lang.WORK_ORDER,
    //             "cellTemplate": (container, options) => {
    //                 container.append(options.data.workOrderCount);
    //                 if (options.data.workOrderCount > 0) {
    //                     $('<i/>')
    //                         .addClass('glyphicon glyphicon-info-sign pull-right')
    //                         .attr('style', 'cursor: pointer')
    //                         .click(function () {
    //                             let navigateToState = 'app.workinstruction.workinstructionquery';
    //                             options.data.menuAccessMap = 'SFEfrmSfeWorkInstructions822';
    //                             thisSvc.navigateToScreen(self, options.data.businessUnit, navigateToState, options.data);
    //                             // self.onWorkOrderClick(options.data);
    //                         })
    //                         .appendTo(container);
    //                 }
    //             }
    //         },
    //         {
    //             "alignment":    'center',
    //             "dataField":    'ncCount',
    //             "caption":      lang.NC_ABBR,
    //             "cellTemplate": (container, options) => {
    //                 container.append(options.data.ncCount);
    //                 if (options.data.ncCount > 0) {
    //                     $('<i/>')
    //                         .addClass('glyphicon glyphicon-info-sign pull-right')
    //                         .attr('style', 'cursor: pointer')
    //                         .click(function () {
    //                             //Do something with options.data;
    //                             let params = {
    //                                 "queryType": "NC"
    //                             };
    //                             let cond = {
    //                                 "relation":   "AND",
    //                                 "conditions": [
    //                                     {
    //                                         "columnValue":    229,
    //                                         "operationValue": "1",
    //                                         "criteriaValue":  [ options.data.approvalGroup ]
    //                                     },
    //                                     {
    //                                         "columnValue":    132,
    //                                         "operationValue": "1",
    //                                         "criteriaValue":  [ "WA" ]
    //                                     },
    //                                     {
    //                                         "columnValue":    133,
    //                                         "operationValue": "35"
    //                                     }
    //                                 ]
    //                             };
    //                             params.conditions = JSON.stringify(cond);
    //                             let navigateToState = 'app.nonconformance.nclist';
    //                             params.menuAccessMap = 'NCfrmNcProcess65';
    //                             thisSvc.navigateToScreen(self, options.data.businessUnit, navigateToState, params);
    //                         })
    //                         .appendTo(container);
    //                 }
    //             }
    //         },
    //         {
    //             "alignment":    'center',
    //             "dataField":    'ncTaskCount',
    //             "caption":      lang.NC_TASKS,
    //             "cellTemplate": (container, options) => {
    //                 container.append(options.data.ncTaskCount);
    //                 if (options.data.ncTaskCount > 0) {
    //                     $('<i/>')
    //                         .addClass('glyphicon glyphicon-info-sign pull-right')
    //                         .attr('style', 'cursor: pointer')
    //                         .click(function () {
    //                             //Do something with options.data;
    //                             let params = {
    //                                 "queryType": "NC"
    //                             };
    //                             let cond = {
    //                                 "relation":   "AND",
    //                                 "conditions": [
    //                                     {
    //                                         "columnValue":    840,
    //                                         "operationValue": "1",
    //                                         "criteriaValue":  [ options.data.approvalGroup ]
    //                                     },
    //                                     {
    //                                         "columnValue":    132,
    //                                         "operationValue": "20",
    //                                         "criteriaValue":  [ "VD" ]
    //                                     },
    //                                     {
    //                                         "columnValue":    132,
    //                                         "operationValue": "20",
    //                                         "criteriaValue":  [ "CLS" ]
    //                                     }
    //                                 ]
    //                             };
    //                             params.conditions = JSON.stringify(cond);
    //                             let navigateToState = 'app.nonconformance.nclist';
    //                             params.menuAccessMap = 'NCfrmNcProcess65';
    //                             thisSvc.navigateToScreen(self, options.data.businessUnit, navigateToState, params);
    //                         })
    //                         .appendTo(container);
    //                 }
    //             }
    //         },
    //         {
    //             "alignment":    'center',
    //             "dataField":    'caCount',
    //             "caption":      lang.CA_ABBR,
    //             "cellTemplate": (container, options) => {
    //                 container.append(options.data.caCount);
    //                 if (options.data.caCount > 0) {
    //                     $('<i/>')
    //                         .addClass('glyphicon glyphicon-info-sign pull-right')
    //                         .attr('style', 'cursor: pointer')
    //                         .click(function () {
    //                             //Do something with options.data;
    //                             let params = {
    //                                 "queryType": "CA"
    //                             };
    //                             let cond = {
    //                                 "relation":   "AND",
    //                                 "conditions": [
    //                                     {
    //                                         "columnValue":    77,
    //                                         "operationValue": "1",
    //                                         "criteriaValue":  [ options.data.approvalGroup ]
    //                                     },
    //                                     {
    //                                         "columnValue":    81,
    //                                         "operationValue": "1",
    //                                         "criteriaValue":  [ "WA" ]
    //                                     },
    //                                     {
    //                                         "columnValue":    297,
    //                                         "operationValue": "5"
    //                                     }
    //                                 ]
    //                             };
    //                             params.conditions = JSON.stringify(cond);
    //                             let navigateToState = 'app.correctiveaction.calist';
    //                             params.menuAccessMap = 'CAfrmCaProcess1';
    //                             thisSvc.navigateToScreen(self, options.data.businessUnit, navigateToState, params);
    //                         })
    //                         .appendTo(container);
    //                 }
    //             }
    //         },
    //         {
    //             "alignment":    'center',
    //             "dataField":    'caTaskCount',
    //             "caption":      lang.CA_TASKS,
    //             "cellTemplate": (container, options) => {
    //                 container.append(options.data.caTaskCount);
    //                 if (options.data.caTaskCount > 0) {
    //                     $('<i/>')
    //                         .addClass('glyphicon glyphicon-info-sign pull-right')
    //                         .attr('style', 'cursor: pointer')
    //                         .click(function () {
    //                             //Do something with options.data;
    //                             let params = {
    //                                 "queryType": "CA"
    //                             };
    //                             let cond = {
    //                                 "relation":   "AND",
    //                                 "conditions": [
    //                                     {
    //                                         "columnValue":    841,
    //                                         "operationValue": "1",
    //                                         "criteriaValue":  [ options.data.approvalGroup ]
    //                                     },
    //                                     {
    //                                         "columnValue":    497,
    //                                         "operationValue": "20",
    //                                         "criteriaValue":  [ "VD" ]
    //                                     },
    //                                     {
    //                                         "columnValue":    497,
    //                                         "operationValue": "20",
    //                                         "criteriaValue":  [ "CLS" ]
    //                                     }
    //                                 ]
    //                             };
    //                             params.conditions = JSON.stringify(cond);
    //                             let navigateToState = 'app.correctiveaction.calist';
    //                             params.menuAccessMap = 'CAfrmCaProcess1';
    //                             thisSvc.navigateToScreen(self, options.data.businessUnit, navigateToState, params);
    //                         })
    //                         .appendTo(container);
    //                 }
    //             }
    //         },
    //         {
    //             "alignment":    'center',
    //             "dataField":    'chCount',
    //             "caption":      lang.CH_ABBR,
    //             "cellTemplate": (container, options) => {
    //                 container.append(options.data.chCount);
    //                 if (options.data.chCount > 0) {
    //                     $('<i/>')
    //                         .addClass('glyphicon glyphicon-info-sign pull-right')
    //                         .attr('style', 'cursor: pointer')
    //                         .click(function () {
    //                             //Do something with options.data;
    //                             let params = {
    //                                 "queryType": "CH"
    //                             };
    //                             let cond = {
    //                                 "relation":   "AND",
    //                                 "conditions": [
    //                                     {
    //                                         "columnValue":    958,
    //                                         "operationValue": "1",
    //                                         "criteriaValue":  [ options.data.approvalGroup ]
    //                                     },
    //                                     {
    //                                         "columnValue":    440,
    //                                         "operationValue": "1",
    //                                         "criteriaValue":  [ "WA" ]
    //                                     },
    //                                     {
    //                                         "columnValue":    508,
    //                                         "operationValue": "5"
    //                                     }
    //                                 ]
    //                             };
    //                             params.conditions = JSON.stringify(cond);
    //                             let navigateToState = 'app.complainthandling.chlist';
    //                             params.menuAccessMap = 'CHfrmChProcess502';
    //                             thisSvc.navigateToScreen(self, options.data.businessUnit, navigateToState, params);
    //                         })
    //                         .appendTo(container);
    //                 }
    //             }
    //         },
    //         {
    //             "alignment":    'center',
    //             "dataField":    'amCount',
    //             "caption":      lang.AM_ABBR,
    //             "cellTemplate": (container, options) => {
    //                 container.append(options.data.amCount);
    //                 if (options.data.amCount > 0) {
    //                     $('<i/>')
    //                         .addClass('glyphicon glyphicon-info-sign pull-right')
    //                         .attr('style', 'cursor: pointer')
    //                         .click(function () {
    //                             //Do something with options.data;
    //                             let params = {
    //                                 "queryType": "AM"
    //                             };
    //                             let cond = {
    //                                 "relation":   "AND",
    //                                 "conditions": [
    //                                     {
    //                                         "columnValue":    33,
    //                                         "operationValue": "1",
    //                                         "criteriaValue":  [ options.data.approvalGroup ]
    //                                     },
    //                                     {
    //                                         "columnValue":    26,
    //                                         "operationValue": "20",
    //                                         "criteriaValue":  [ "C" ]
    //                                     }
    //                                 ]
    //                             };
    //                             params.conditions = JSON.stringify(cond);
    //                             let navigateToState = 'app.auditprocess.auditlist';
    //                             params.menuAccessMap = 'AMfrmAMAudit384';
    //                             thisSvc.navigateToScreen(self, options.data.businessUnit, navigateToState, params);
    //                         })
    //                         .appendTo(container);
    //                 }
    //             }
    //         },
    //         {
    //             "alignment":    'center',
    //             "dataField":    'dmCount',
    //             "caption":      lang.DM_ABBR,
    //             "cellTemplate": (container, options) => {
    //                 container.append(options.data.dmCount);
    //                 if (options.data.dmCount > 0) {
    //                     $('<i/>')
    //                         .addClass('glyphicon glyphicon-info-sign pull-right')
    //                         .attr('style', 'cursor: pointer')
    //                         .click(function () {
    //                             //Do something with options.data;
    //                             let params = {
    //                                 "queryType": "DM"
    //                             };
    //                             let cond = {
    //                                 "relation":   "AND",
    //                                 "conditions": [
    //                                     {
    //                                         "columnValue":    422,
    //                                         "operationValue": "1",
    //                                         "criteriaValue":  [ options.data.approvalGroup ]
    //                                     },
    //                                     {
    //                                         "columnValue":    424,
    //                                         "operationValue": "1",
    //                                         "criteriaValue":  [ "WA" ]
    //                                     },
    //                                     {
    //                                         "columnValue":    425,
    //                                         "operationValue": "5"
    //                                     }
    //                                 ]
    //                             };
    //                             params.conditions = JSON.stringify(cond);
    //                             let navigateToState = 'app.documentmanagement.dmprocess.dmlist';
    //                             params.menuAccessMap = 'DMfrmDmProcess646';
    //                             thisSvc.navigateToScreen(self, options.data.businessUnit, navigateToState, params);
    //                         })
    //                         .appendTo(container);
    //                 }
    //             }
    //         },
    //         {
    //             "alignment":    'center',
    //             "dataField":    'dmTaskCount',
    //             "caption":      lang.DM_TASKS,
    //             "cellTemplate": (container, options) => {
    //                 container.append(options.data.dmTaskCount);
    //                 if (options.data.dmTaskCount > 0) {
    //                     $('<i/>')
    //                         .addClass('glyphicon glyphicon-info-sign pull-right')
    //                         .attr('style', 'cursor: pointer')
    //                         .click(function () {
    //                             //Do something with options.data;
    //                             let params = {
    //                                 "queryType": "DM"
    //                             };
    //                             let cond = {
    //                                 "relation":   "AND",
    //                                 "conditions": [
    //                                     {
    //                                         "columnValue":    1006,
    //                                         "operationValue": "1",
    //                                         "criteriaValue":  [ options.data.approvalGroup ]
    //                                     },
    //                                     {
    //                                         "columnValue":    424,
    //                                         "operationValue": "20",
    //                                         "criteriaValue":  [ "VD" ]
    //                                     },
    //                                     {
    //                                         "columnValue":    424,
    //                                         "operationValue": "20",
    //                                         "criteriaValue":  [ "CLS" ]
    //                                     }
    //                                 ]
    //                             };
    //                             params.conditions = JSON.stringify(cond);
    //                             let navigateToState = 'app.documentmanagement.dmprocess.dmlist';
    //                             params.menuAccessMap = 'DMfrmDmProcess646';
    //                             thisSvc.navigateToScreen(self, options.data.businessUnit, navigateToState, params);
    //                         })
    //                         .appendTo(container);
    //                 }
    //             }
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'ipCriteriaCount',
    //             "caption":   lang.IP_CRITERIA
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'ipCommCritCount',
    //             "caption":   lang.IP_COMM_CRIT
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'riCriteriaCount',
    //             "caption":   lang.RI_CRITERIA
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'riCommCritCount',
    //             "caption":   lang.RI_COMM_CRIT
    //         },
    //         {
    //             "alignment":    'center',
    //             "dataField":    'manufacturingPlanCount',
    //             "caption":      lang.MANUFACTURING_PLAN,
    //             "cellTemplate": (container, options) => {
    //                 container.append(options.data.manufacturingPlanCount);
    //                 if (options.data.manufacturingPlanCount > 0) {
    //                     $('<i/>')
    //                         .addClass('glyphicon glyphicon-info-sign pull-right')
    //                         .attr('style', 'cursor: pointer')
    //                         .click(function () {
    //                             //Do something with options.data;
    //                             let params = {
    //                                 "queryType": "dashboard"
    //                             };
    //                             let navigateToState = 'app.masterdata.mdmanufacturingplan.mdmanufacturingplanlist';
    //                             params.menuAccessMap = 'SFEfrmManufacturingPlan822';
    //                             thisSvc.navigateToScreen(self, options.data.businessUnit, navigateToState, params);
    //                         })
    //                         .appendTo(container);
    //                 }
    //             }
    //         },
    //         {
    //             "alignment":    'center',
    //             "dataField":    'apqCount',
    //             "caption":      lang.ADV_PRODUCT_QUALITY,
    //             "cellTemplate": (container, options) => {
    //                 container.append(options.data.apqCount);
    //                 if (options.data.apqCount > 0) {
    //                     $('<i/>')
    //                         .addClass('glyphicon glyphicon-info-sign pull-right')
    //                         .attr('style', 'cursor: pointer')
    //                         .click(function () {
    //                             let params = {
    //                                 "queryType": "APQ"
    //                             };
    //                             let cond = {
    //                                 "relation":   "AND",
    //                                 "conditions": [
    //                                     {
    //                                         "columnValue":    950,
    //                                         "operationValue": "31",
    //                                         "criteriaValue":  [ options.data.approvalGroup ]
    //                                     },
    //                                     {
    //                                         "columnValue":    913,
    //                                         "operationValue": "20",
    //                                         "criteriaValue":  [ "VD" ]
    //                                     },
    //                                     {
    //                                         "columnValue":    913,
    //                                         "operationValue": "20",
    //                                         "criteriaValue":  [ "CLS" ]
    //                                     }
    //                                 ]
    //                             };
    //                             params.conditions = JSON.stringify(cond);
    //                             let navigateToState = 'app.advproductquality.apqlist';
    //                             params.menuAccessMap = 'APQfrmApqProcess1075';
    //                             thisSvc.navigateToScreen(self, options.data.businessUnit, navigateToState, params);
    //                         })
    //                         .appendTo(container);
    //                 }
    //             }
    //         },
    //         {
    //             "alignment":    'center',
    //             "dataField":    'apqTaskCount',
    //             "caption":      lang.APQ_TASKS,
    //             "cellTemplate": (container, options) => {
    //                 container.append(options.data.apqTaskCount);
    //                 if (options.data.apqTaskCount > 0) {
    //                     $('<i/>')
    //                         .addClass('glyphicon glyphicon-info-sign pull-right')
    //                         .attr('style', 'cursor: pointer')
    //                         .click(function () {
    //                             let params = {
    //                                 "queryType": "APQ"
    //                             };
    //                             let cond = {
    //                                 "relation":   "AND",
    //                                 "conditions": [
    //                                     {
    //                                         "columnValue":    955,
    //                                         "operationValue": "31",
    //                                         "criteriaValue":  [ options.data.approvalGroup ]
    //                                     },
    //                                     {
    //                                         "columnValue":    913,
    //                                         "operationValue": "20",
    //                                         "criteriaValue":  [ "VD" ]
    //                                     },
    //                                     {
    //                                         "columnValue":    913,
    //                                         "operationValue": "20",
    //                                         "criteriaValue":  [ "CLS" ]
    //                                     }
    //                                 ]
    //                             };
    //                             params.conditions = JSON.stringify(cond);
    //                             let navigateToState = 'app.advproductquality.apqlist';
    //                             params.menuAccessMap = 'APQfrmApqProcess1075';
    //                             thisSvc.navigateToScreen(self, options.data.businessUnit, navigateToState, params);
    //                         })
    //                         .appendTo(container);
    //                 }
    //             }
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'businessUnit',
    //             "caption":   lang.BUSINESS_UNIT
    //         }
    //     ];
    //     return columns;
    // }

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new SfeDashboardService(dataService);
    }

}

SfeDashboardService.factory.$inject = [ 'dataService' ];
export default SfeDashboardService;
