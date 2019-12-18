// LINT_TAG 3AD8BF5AC8E957BCC9AA30D801F9A576305BE73EC1E0D40BBD3E084C0E50EFFC
'use strict';
import $log from 'hlog';
import lodash from 'lodash';

class DashboardService {
    constructor(dataService) {
        this.dataservice = dataService;
    }

    getSupplierDashboard(params) {
        return this.dataservice.getSupplierDashboard(params).then(result => result.data);
    }

    getData(params) {
        console.log("dashboard svc called");
        return this.dataservice.dashboardGet(params).then(result => result.data);
    }

    getSerials(params) {
        console.log("getSerials svc called");
        return this.dataservice.getDashboardSerials(params).then(result => result.data);
    }

    getDashboardPreferences(params) {
        return this.dataservice.getDashboardPreferences(params).then(result => result.data);
    }

    updateDashboardPrefs(params) {
        return this.dataservice.updateDashboardPrefs(params).then(result => result.data);
    }

    getDataForDashboardQuery(params) {
        return this.dataservice.getDataForDashboardQuery(params).then(result => result.data);
    }

    loadCharts(params) {
        console.log("dashboardsvc:: loadcharts:: ", params);
        return this.dataservice.loadCharts(params);
    }

    deleteChart(params) {
        return this.dataservice.removeChart(params);
    }

    getActionCountData(params) {
        return this.dataservice.getActionCountData(params).then(result => result.data);
    }

    getDataForDashboardChart(params, hideLoadPanel) {
        return this.dataservice.getDataForDashboardChart(params, hideLoadPanel).then(result => result.data);
    }

    getAllChartsForUserType(params) {
        return this.dataservice.getAllChartsForUserType(params);
    }

    getDashboardPreferencesForUserType(params) {
        return this.dataservice.getDashboardPreferencesForUserType(params).then(result => result.data);
    }

    assignChartToDashboard(params) {
        return this.dataservice.assignChartToDashboard(params).then(result => result.data);
    }

    addChartToDashboard(params) {
        return this.dataservice.addChartToDashboard(params).then(result => result.data);
    }

    removeChartFromDashboard(params) {
        return this.dataservice.removeChartFromDashboard(params).then(result => result.data);
    }

    getAllCharts(params) {
        return this.dataservice.getAllCharts(params).then(result => result.data);
    }

    getDrillDownData(params) {
        return this.dataservice.getDrillDownData(params).then(result => result.data);
    }

    getActionCountGridColumns(self) {
        var lang = self.vari[0];
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'loginid',
                "caption":   lang.LOGIN_ID
            },
            {
                "alignment": 'center',
                "dataField": 'name',
                "caption":   lang.NAME
            },
            {
                "alignment":    'center',
                "dataField":    'workOrder',
                "caption":      lang.WORK_ORDER,
                "cellTemplate": (container, options) => {
                    if (options.data.workOrderCount >= 0 && options.data.businessUnit === self.userData.businessUnit) {
                        $('<a/>').addClass('dx-link')
                            .text(options.data.workOrderCount)
                            .on('dxclick', function () {
                                self.onWorkOrderClick(options.data);
                            })
                            .appendTo(container);
                    } else {
                        container.append(options.data.workOrderCount);
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'ncCount',
                "caption":      lang.NC_ABBR,
                "cellTemplate": (container, options) => {
                    if (options.data.ncCount > 0 && options.data.businessUnit === self.userData.businessUnit) {
                        $('<a/>').addClass('dx-link')
                            .text(options.data.ncCount)
                            .on('dxclick', function () {
                                //Do something with options.data;
                                let params = {
                                    "queryType": "NC"
                                };
                                let cond = {
                                    "relation":   "AND",
                                    "conditions": [
                                        {
                                            "columnValue":    119,
                                            "operationValue": "1",
                                            "criteriaValue":  [ options.data.loginid ]
                                        },
                                        {
                                            "columnValue":    132,
                                            "operationValue": "20",
                                            "criteriaValue":  [ "VD" ]
                                        },
                                        {
                                            "columnValue":    132,
                                            "operationValue": "20",
                                            "criteriaValue":  [ "CLS" ]
                                        }
                                    ]
                                };
                                params.conditions = JSON.stringify(cond);
                                self.$state.go('app.nonconformance.nclist', { "data": { "params": params } } );
                            })
                            .appendTo(container);
                    } else {
                        container.append(options.data.ncCount);
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'ncTaskCount',
                "caption":      lang.NC_TASKS,
                "cellTemplate": (container, options) => {
                    if (options.data.ncTaskCount > 0 && options.data.businessUnit === self.userData.businessUnit) {
                        $('<a/>').addClass('dx-link')
                            .text(options.data.ncTaskCount)
                            .on('dxclick', function () {
                                //Do something with options.data;
                                let params = {
                                    "queryType": "NC"
                                };
                                let cond = {
                                    "relation":   "AND",
                                    "conditions": [
                                        {
                                            "columnValue":    840,
                                            "operationValue": "1",
                                            "criteriaValue":  [ options.data.loginid ]
                                        },
                                        {
                                            "columnValue":    132,
                                            "operationValue": "20",
                                            "criteriaValue":  [ "VD" ]
                                        },
                                        {
                                            "columnValue":    132,
                                            "operationValue": "20",
                                            "criteriaValue":  [ "CLS" ]
                                        }
                                    ]
                                };
                                params.conditions = JSON.stringify(cond);
                                self.$state.go('app.nonconformance.nclist', { "data": { "params": params } } );
                            })
                            .appendTo(container);
                    } else {
                        container.append(options.data.ncTaskCount);
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'caCount',
                "caption":      lang.CA_ABBR,
                "cellTemplate": (container, options) => {
                    if (options.data.caCount > 0 && options.data.businessUnit === self.userData.businessUnit) {
                        $('<a/>').addClass('dx-link')
                            .text(options.data.caCount)
                            .on('dxclick', function () {
                                //Do something with options.data;
                                let params = {
                                    "queryType": "CA"
                                };
                                let cond = {
                                    "relation":   "AND",
                                    "conditions": [
                                        {
                                            "columnValue":    144,
                                            "operationValue": "1",
                                            "criteriaValue":  [ options.data.loginid ]
                                        },
                                        {
                                            "columnValue":    497,
                                            "operationValue": "20",
                                            "criteriaValue":  [ "VD" ]
                                        },
                                        {
                                            "columnValue":    497,
                                            "operationValue": "20",
                                            "criteriaValue":  [ "CLS" ]
                                        }
                                    ]
                                };
                                params.conditions = JSON.stringify(cond);
                                self.$state.go('app.correctiveaction.calist', { "data": { "params": params } } );
                            })
                            .appendTo(container);
                    } else {
                        container.append(options.data.caCount);
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'caTaskCount',
                "caption":      lang.CA_TASKS,
                "cellTemplate": (container, options) => {
                    if (options.data.caTaskCount > 0 && options.data.businessUnit === self.userData.businessUnit) {
                        $('<a/>').addClass('dx-link')
                            .text(options.data.caTaskCount)
                            .on('dxclick', function () {
                                //Do something with options.data;
                                let params = {
                                    "queryType": "CA"
                                };
                                let cond = {
                                    "relation":   "AND",
                                    "conditions": [
                                        {
                                            "columnValue":    841,
                                            "operationValue": "1",
                                            "criteriaValue":  [ options.data.loginid ]
                                        },
                                        {
                                            "columnValue":    497,
                                            "operationValue": "20",
                                            "criteriaValue":  [ "VD" ]
                                        },
                                        {
                                            "columnValue":    497,
                                            "operationValue": "20",
                                            "criteriaValue":  [ "CLS" ]
                                        }
                                    ]
                                };
                                params.conditions = JSON.stringify(cond);
                                self.$state.go('app.correctiveaction.calist', { "data": { "params": params } } );
                            })
                            .appendTo(container);
                    } else {
                        container.append(options.data.caTaskCount);
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'chCount',
                "caption":      lang.CH_ABBR,
                "cellTemplate": (container, options) => {
                    if (options.data.chCount > 0 && options.data.businessUnit === self.userData.businessUnit) {
                        $('<a/>').addClass('dx-link')
                            .text(options.data.chCount)
                            .on('dxclick', function () {
                                //Do something with options.data;
                                let params = {
                                    "queryType": "CH"
                                };
                                let cond = {
                                    "relation":   "AND",
                                    "conditions": [
                                        {
                                            "columnValue":    652,
                                            "operationValue": "1",
                                            "criteriaValue":  [ options.data.loginid ]
                                        },
                                        {
                                            "columnValue":    440,
                                            "operationValue": "20",
                                            "criteriaValue":  [ "VD" ]
                                        },
                                        {
                                            "columnValue":    440,
                                            "operationValue": "20",
                                            "criteriaValue":  [ "CLS" ]
                                        }
                                    ]
                                };
                                params.conditions = JSON.stringify(cond);
                                self.$state.go('app.complainthandling.chlist', { "data": { "params": params } } );
                            })
                            .appendTo(container);
                    } else {
                        container.append(options.data.chCount);
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'amCount',
                "caption":      lang.AM_ABBR,
                "cellTemplate": (container, options) => {
                    if (options.data.amCount > 0 && options.data.businessUnit === self.userData.businessUnit) {
                        $('<a/>').addClass('dx-link')
                            .text(options.data.amCount)
                            .on('dxclick', function () {
                                //Do something with options.data;
                                let params = {
                                    "queryType": "AM"
                                };
                                let cond = {
                                    "relation":   "AND",
                                    "conditions": [
                                        {
                                            "columnValue":    33,
                                            "operationValue": "1",
                                            "criteriaValue":  [ options.data.loginid ]
                                        },
                                        {
                                            "columnValue":    26,
                                            "operationValue": "20",
                                            "criteriaValue":  [ "C" ]
                                        }
                                    ]
                                };
                                params.conditions = JSON.stringify(cond);
                                self.$state.go('app.auditprocess.auditlist', { "data": { "params": params } } );
                            })
                            .appendTo(container);
                    } else {
                        container.append(options.data.amCount);
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'dmCount',
                "caption":      lang.DM_ABBR,
                "cellTemplate": (container, options) => {
                    if (options.data.dmCount > 0 && options.data.businessUnit === self.userData.businessUnit) {
                        $('<a/>').addClass('dx-link')
                            .text(options.data.dmCount)
                            .on('dxclick', function () {
                                //Do something with options.data;
                                let params = {
                                    "queryType": "DM"
                                };
                                let cond = {
                                    "relation":   "AND",
                                    "conditions": [
                                        {
                                            "columnValue":    393,
                                            "operationValue": "1",
                                            "criteriaValue":  [ options.data.loginid ]
                                        },
                                        {
                                            "columnValue":    424,
                                            "operationValue": "262",
                                            "criteriaValue":  [ "WE", "WA", "WR" ]
                                        }
                                    ]
                                };
                                params.conditions = JSON.stringify(cond);
                                self.$state.go('app.documentmanagement.dmprocess.dmlist', { "data": { "params": params } } );
                            })
                            .appendTo(container);
                    } else {
                        container.append(options.data.dmCount);
                    }
                }
            },
            {
                "alignment": 'center',
                "dataField": 'ipCriteriaCount',
                "caption":   lang.IP_CRITERIA
            },
            {
                "alignment": 'center',
                "dataField": 'ipCommCritCount',
                "caption":   lang.IP_COMM_CRIT
            },
            {
                "alignment": 'center',
                "dataField": 'riCriteriaCount',
                "caption":   lang.RI_CRITERIA
            },
            {
                "alignment": 'center',
                "dataField": 'riCommCritCount',
                "caption":   lang.RI_COMM_CRIT
            },
            {
                "alignment":    'center',
                "dataField":    'manufacturingPlanCount',
                "caption":      lang.MANUFACTURING_PLAN,
                "cellTemplate": (container, options) => {
                    if (options.data.manufacturingPlanCount > 0 && options.data.businessUnit === self.userData.businessUnit && (self.userData.menuAccessMap.SFEfrmManufacturingPlan822.accessType != "N")) {
                        $('<a/>').addClass('dx-link')
                            .text(options.data.manufacturingPlanCount)
                            .on('dxclick', function () {
                                //Do something with options.data;
                                let params = {
                                    "queryType": "dashboard"
                                };
                                self.$state.go('app.masterdata.mdmanufacturingplan.mdmanufacturingplanlist', { "data": { "params": params } } );
                            })
                            .appendTo(container);
                    } else {
                        container.append(options.data.manufacturingPlanCount);
                    }
                }
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }
    //
    getOpListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'workOrder',
                "caption":   lang.WORK_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "caption":   lang.STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'operationStatus',
                "caption":   lang.OPERATION_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "caption":   lang.STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'device',
                "caption":   'Device'
            },
            {
                "alignment": 'center',
                "dataField": 'startTime',
                "dataType":  'text',
                "caption":   lang.START_TIME
            },
            {
                "alignment":    'center',
                "dataField":    'duration',
                "caption":      'Time Remaining (Mins)',
                "cellTemplate": function (container, options) {
                    if (options.data.duration <= 0) {
                        container.addClass('tip-red-background');
                    } else if (options.data.duration <= 20) {
                        container.addClass('tip-yellow-background');
                    }
                    container[0].innerText = options.data.duration;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang.OPERATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'launchExternalType',
                "caption":   lang.OPERATION_METHOD
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrderSub',
                "caption":   lang.SUB_STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'qtyMfg',
                "caption":   lang.MFG_COMPLETION_QTY
            },
            {
                "alignment": 'center',
                "dataField": 'qtyAccepted',
                "caption":   lang.ACCEPTED_QTY
            },
            {
                "alignment": 'center',
                "dataField": 'qtyScrap',
                "caption":   lang.SCRAPPED_QTY
            },
            {
                "alignment": 'center',
                "dataField": 'qtyNcr',
                "caption":   lang.NCR_QTY
            },
            {
                "alignment": 'center',
                "dataField": 'workOrderQty',
                "caption":   lang.TOTAL_QTY
            },
            {
                "alignment":          'center',
                "dataField":          'opControlInspection',
                "caption":            lang.INSPECTION,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.opControlInspection == 'T' || data.opControlInspection == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'altOperation',
                "caption":   lang.ALTERNATE_OPERATION
            }
        ];
        return columns;
    }

    getDashboardGridData(dateToFrmtDateDetailed) {
        if (this.dashboardGridData) {
            return this.dashboardGridData;
        } else {
            this.dashboardGridData = this.getSfeDashboardGridData(dateToFrmtDateDetailed);
            return this.dashboardGridData;
        }
    }

    formatDateAfterSubtractingMins(dateToFrmtDateDetailed, dateObj, minsToSubtract) {
        if (dateObj && minsToSubtract) {
            let dateToFormat = new Date(dateObj);
            dateToFormat.setMinutes(dateToFormat.getMinutes() - minsToSubtract);
            return dateToFrmtDateDetailed(dateToFormat);
        } else {
            return null;
        }
    }

    getSfeDashboardGridData(dateToFrmtDateDetailed) {
        let data = [
            {
                "workOrder":              "N7.3.18.2",
                "partNumber":             "AA00-55",
                "device":                 "Oven 1",
                "startTime":              this.formatDateAfterSubtractingMins(dateToFrmtDateDetailed, new Date(), 125),
                "duration":               19,
                "stepSn":                 31740,
                "groupId":                2018388,
                "routeRev":               1,
                "operationCode":          "ASSY",
                "stepOrder":              10,
                "altOperation":           "N",
                "operationHours":         0,
                "businessUnit":           "ORA",
                "workCenter":             null,
                "operationStatus":        "S",
                "deptCode":               null,
                "reworkType":             null,
                "processCode":            null,
                "toolNum":                null,
                "priorityOverrideType":   null,
                "skillLevel":             null,
                "launchExternalType":     "N",
                "stepOrderDesc":          null,
                "whoModifiedStep":        "njp",
                "dateModifiedStep":       1530622532000,
                "hostMrpType":            null,
                "hostOrganization":       null,
                "hostLastImportDate":     -2209140000000,
                "hostItemid":             0,
                "stepOrderSub":           1,
                "fromHost":               "F",
                "reworkStep":             "F",
                "stepOrderMtsn":          0,
                "stepOrderAttachmentGrp": 0,
                "opControlInspection":    "F",
                "opControlManufacturing": "F",
                "opControlOsp":           "F",
                "qtyAccepted":            0,
                "qtyScrap":               0,
                "qtyNcr":                 0,
                "qtyMfg":                 0,
                "opcodeRevision":         128,
                "operationDesc":          "Assembly Operation",
                "workOrderQty":           15,
                "ipCompletedQty":         0,
                "prevFailedCount":        0,
                "openNcCount":            0,
                "closedNcCount":          0,
                "openFailchainNcCount":   0,
                "ncFlagCount":            0,
                "ncClosedFlagCount":      0,
                "reqSfeWitness":          null,
                "rstatus":                "A",
                "gworkOrderOperStepsPk":  1272965
            },
            {
                "workOrder":              "N7.3.18.2",
                "partNumber":             "AA00-55",
                "device":                 "Oven 2",
                "startTime":              this.formatDateAfterSubtractingMins(dateToFrmtDateDetailed, new Date(), 133),
                "duration":               27,
                "stepSn":                 31741,
                "groupId":                2018389,
                "routeRev":               1,
                "operationCode":          "T/I",
                "stepOrder":              20,
                "altOperation":           "N",
                "operationHours":         0,
                "businessUnit":           "ORA",
                "workCenter":             null,
                "operationStatus":        "S",
                "deptCode":               null,
                "reworkType":             null,
                "processCode":            null,
                "toolNum":                null,
                "priorityOverrideType":   null,
                "skillLevel":             null,
                "launchExternalType":     "S",
                "stepOrderDesc":          null,
                "whoModifiedStep":        "njp",
                "dateModifiedStep":       1530622532000,
                "hostMrpType":            null,
                "hostOrganization":       null,
                "hostLastImportDate":     -2209140000000,
                "hostItemid":             0,
                "stepOrderSub":           1,
                "fromHost":               "F",
                "reworkStep":             "F",
                "stepOrderMtsn":          0,
                "stepOrderAttachmentGrp": 0,
                "opControlInspection":    "T",
                "opControlManufacturing": "F",
                "opControlOsp":           "F",
                "qtyAccepted":            0,
                "qtyScrap":               0,
                "qtyNcr":                 0,
                "qtyMfg":                 0,
                "opcodeRevision":         1,
                "operationDesc":          null,
                "workOrderQty":           15,
                "ipCompletedQty":         0,
                "prevFailedCount":        0,
                "openNcCount":            0,
                "closedNcCount":          0,
                "openFailchainNcCount":   0,
                "ncFlagCount":            0,
                "ncClosedFlagCount":      0,
                "reqSfeWitness":          null,
                "rstatus":                "A",
                "gworkOrderOperStepsPk":  1272966
            },
            {
                "workOrder":              "N7.3.18.2",
                "partNumber":             "AA00-55",
                "device":                 "Oven 3",
                "startTime":              this.formatDateAfterSubtractingMins(dateToFrmtDateDetailed, new Date(), 201),
                "duration":               -11,
                "stepSn":                 31742,
                "groupId":                2018390,
                "routeRev":               1,
                "operationCode":          "FINS",
                "stepOrder":              30,
                "altOperation":           "N",
                "operationHours":         0,
                "businessUnit":           "ORA",
                "workCenter":             null,
                "operationStatus":        "S",
                "deptCode":               null,
                "reworkType":             null,
                "processCode":            null,
                "toolNum":                null,
                "priorityOverrideType":   null,
                "skillLevel":             null,
                "launchExternalType":     "S",
                "stepOrderDesc":          null,
                "whoModifiedStep":        "njp",
                "dateModifiedStep":       1530622532000,
                "hostMrpType":            null,
                "hostOrganization":       null,
                "hostLastImportDate":     -2209140000000,
                "hostItemid":             0,
                "stepOrderSub":           1,
                "fromHost":               "F",
                "reworkStep":             "F",
                "stepOrderMtsn":          0,
                "stepOrderAttachmentGrp": 0,
                "opControlInspection":    "T",
                "opControlManufacturing": "F",
                "opControlOsp":           "F",
                "qtyAccepted":            0,
                "qtyScrap":               0,
                "qtyNcr":                 0,
                "qtyMfg":                 0,
                "opcodeRevision":         1,
                "operationDesc":          null,
                "workOrderQty":           15,
                "ipCompletedQty":         0,
                "prevFailedCount":        0,
                "openNcCount":            0,
                "closedNcCount":          0,
                "openFailchainNcCount":   0,
                "ncFlagCount":            0,
                "ncClosedFlagCount":      0,
                "reqSfeWitness":          null,
                "rstatus":                "A",
                "gworkOrderOperStepsPk":  1272967
            },
            {
                "workOrder":              "N7.3.18.2",
                "partNumber":             "AA00-55",
                "device":                 "Oven 4",
                "startTime":              this.formatDateAfterSubtractingMins(dateToFrmtDateDetailed, new Date(), 272),
                "duration":               53,
                "stepSn":                 31743,
                "groupId":                2018391,
                "routeRev":               1,
                "operationCode":          "DISP",
                "stepOrder":              40,
                "altOperation":           "N",
                "operationHours":         0,
                "businessUnit":           "ORA",
                "workCenter":             null,
                "operationStatus":        "S",
                "deptCode":               null,
                "reworkType":             null,
                "processCode":            null,
                "toolNum":                null,
                "priorityOverrideType":   null,
                "skillLevel":             null,
                "launchExternalType":     "I",
                "stepOrderDesc":          null,
                "whoModifiedStep":        "njp",
                "dateModifiedStep":       1530622532000,
                "hostMrpType":            null,
                "hostOrganization":       null,
                "hostLastImportDate":     -2209140000000,
                "hostItemid":             0,
                "stepOrderSub":           1,
                "fromHost":               "F",
                "reworkStep":             "F",
                "stepOrderMtsn":          0,
                "stepOrderAttachmentGrp": 0,
                "opControlInspection":    "T",
                "opControlManufacturing": "F",
                "opControlOsp":           "F",
                "qtyAccepted":            0,
                "qtyScrap":               0,
                "qtyNcr":                 0,
                "qtyMfg":                 0,
                "opcodeRevision":         3,
                "operationDesc":          "Final Inspection ",
                "workOrderQty":           15,
                "ipCompletedQty":         0,
                "prevFailedCount":        0,
                "openNcCount":            0,
                "closedNcCount":          0,
                "openFailchainNcCount":   0,
                "ncFlagCount":            0,
                "ncClosedFlagCount":      0,
                "reqSfeWitness":          null,
                "rstatus":                "A",
                "gworkOrderOperStepsPk":  1272968
            }, {
                "workOrder":              "N7.3.18.3",
                "partNumber":             "AA00-56",
                "device":                 "Oven 1",
                "startTime":              this.formatDateAfterSubtractingMins(dateToFrmtDateDetailed, new Date(), 311),
                "duration":               43,
                "stepSn":                 31740,
                "groupId":                2018388,
                "routeRev":               1,
                "operationCode":          "ASSY",
                "stepOrder":              10,
                "altOperation":           "N",
                "operationHours":         0,
                "businessUnit":           "ORA",
                "workCenter":             null,
                "operationStatus":        "S",
                "deptCode":               null,
                "reworkType":             null,
                "processCode":            null,
                "toolNum":                null,
                "priorityOverrideType":   null,
                "skillLevel":             null,
                "launchExternalType":     "N",
                "stepOrderDesc":          null,
                "whoModifiedStep":        "njp",
                "dateModifiedStep":       1530622532000,
                "hostMrpType":            null,
                "hostOrganization":       null,
                "hostLastImportDate":     -2209140000000,
                "hostItemid":             0,
                "stepOrderSub":           1,
                "fromHost":               "F",
                "reworkStep":             "F",
                "stepOrderMtsn":          0,
                "stepOrderAttachmentGrp": 0,
                "opControlInspection":    "F",
                "opControlManufacturing": "F",
                "opControlOsp":           "F",
                "qtyAccepted":            0,
                "qtyScrap":               0,
                "qtyNcr":                 0,
                "qtyMfg":                 0,
                "opcodeRevision":         128,
                "operationDesc":          "Assembly Operation",
                "workOrderQty":           15,
                "ipCompletedQty":         0,
                "prevFailedCount":        0,
                "openNcCount":            0,
                "closedNcCount":          0,
                "openFailchainNcCount":   0,
                "ncFlagCount":            0,
                "ncClosedFlagCount":      0,
                "reqSfeWitness":          null,
                "rstatus":                "A",
                "gworkOrderOperStepsPk":  1272965
            },
            {
                "workOrder":              "N7.3.18.3",
                "partNumber":             "AA00-56",
                "device":                 "Oven 2",
                "startTime":              this.formatDateAfterSubtractingMins(dateToFrmtDateDetailed, new Date(), 329),
                "duration":               29,
                "stepSn":                 31741,
                "groupId":                2018389,
                "routeRev":               1,
                "operationCode":          "T/I",
                "stepOrder":              20,
                "altOperation":           "N",
                "operationHours":         0,
                "businessUnit":           "ORA",
                "workCenter":             null,
                "operationStatus":        "S",
                "deptCode":               null,
                "reworkType":             null,
                "processCode":            null,
                "toolNum":                null,
                "priorityOverrideType":   null,
                "skillLevel":             null,
                "launchExternalType":     "S",
                "stepOrderDesc":          null,
                "whoModifiedStep":        "njp",
                "dateModifiedStep":       1530622532000,
                "hostMrpType":            null,
                "hostOrganization":       null,
                "hostLastImportDate":     -2209140000000,
                "hostItemid":             0,
                "stepOrderSub":           1,
                "fromHost":               "F",
                "reworkStep":             "F",
                "stepOrderMtsn":          0,
                "stepOrderAttachmentGrp": 0,
                "opControlInspection":    "T",
                "opControlManufacturing": "F",
                "opControlOsp":           "F",
                "qtyAccepted":            0,
                "qtyScrap":               0,
                "qtyNcr":                 0,
                "qtyMfg":                 0,
                "opcodeRevision":         1,
                "operationDesc":          null,
                "workOrderQty":           15,
                "ipCompletedQty":         0,
                "prevFailedCount":        0,
                "openNcCount":            0,
                "closedNcCount":          0,
                "openFailchainNcCount":   0,
                "ncFlagCount":            0,
                "ncClosedFlagCount":      0,
                "reqSfeWitness":          null,
                "rstatus":                "A",
                "gworkOrderOperStepsPk":  1272966
            },
            {
                "workOrder":              "N7.3.18.3",
                "partNumber":             "AA00-56",
                "device":                 "Oven 3",
                "startTime":              this.formatDateAfterSubtractingMins(dateToFrmtDateDetailed, new Date(), 167),
                "duration":               100,
                "stepSn":                 31742,
                "groupId":                2018390,
                "routeRev":               1,
                "operationCode":          "FINS",
                "stepOrder":              30,
                "altOperation":           "N",
                "operationHours":         0,
                "businessUnit":           "ORA",
                "workCenter":             null,
                "operationStatus":        "S",
                "deptCode":               null,
                "reworkType":             null,
                "processCode":            null,
                "toolNum":                null,
                "priorityOverrideType":   null,
                "skillLevel":             null,
                "launchExternalType":     "S",
                "stepOrderDesc":          null,
                "whoModifiedStep":        "njp",
                "dateModifiedStep":       1530622532000,
                "hostMrpType":            null,
                "hostOrganization":       null,
                "hostLastImportDate":     -2209140000000,
                "hostItemid":             0,
                "stepOrderSub":           1,
                "fromHost":               "F",
                "reworkStep":             "F",
                "stepOrderMtsn":          0,
                "stepOrderAttachmentGrp": 0,
                "opControlInspection":    "T",
                "opControlManufacturing": "F",
                "opControlOsp":           "F",
                "qtyAccepted":            0,
                "qtyScrap":               0,
                "qtyNcr":                 0,
                "qtyMfg":                 0,
                "opcodeRevision":         1,
                "operationDesc":          null,
                "workOrderQty":           15,
                "ipCompletedQty":         0,
                "prevFailedCount":        0,
                "openNcCount":            0,
                "closedNcCount":          0,
                "openFailchainNcCount":   0,
                "ncFlagCount":            0,
                "ncClosedFlagCount":      0,
                "reqSfeWitness":          null,
                "rstatus":                "A",
                "gworkOrderOperStepsPk":  1272967
            },
            {
                "workOrder":              "N7.3.18.3",
                "partNumber":             "AA00-56",
                "device":                 "Oven 4",
                "startTime":              this.formatDateAfterSubtractingMins(dateToFrmtDateDetailed, new Date(), 139),
                "duration":               43,
                "stepSn":                 31743,
                "groupId":                2018391,
                "routeRev":               1,
                "operationCode":          "DISP",
                "stepOrder":              40,
                "altOperation":           "N",
                "operationHours":         0,
                "businessUnit":           "ORA",
                "workCenter":             null,
                "operationStatus":        "S",
                "deptCode":               null,
                "reworkType":             null,
                "processCode":            null,
                "toolNum":                null,
                "priorityOverrideType":   null,
                "skillLevel":             null,
                "launchExternalType":     "I",
                "stepOrderDesc":          null,
                "whoModifiedStep":        "njp",
                "dateModifiedStep":       1530622532000,
                "hostMrpType":            null,
                "hostOrganization":       null,
                "hostLastImportDate":     -2209140000000,
                "hostItemid":             0,
                "stepOrderSub":           1,
                "fromHost":               "F",
                "reworkStep":             "F",
                "stepOrderMtsn":          0,
                "stepOrderAttachmentGrp": 0,
                "opControlInspection":    "T",
                "opControlManufacturing": "F",
                "opControlOsp":           "F",
                "qtyAccepted":            0,
                "qtyScrap":               0,
                "qtyNcr":                 0,
                "qtyMfg":                 0,
                "opcodeRevision":         3,
                "operationDesc":          "Final Inspection ",
                "workOrderQty":           15,
                "ipCompletedQty":         0,
                "prevFailedCount":        0,
                "openNcCount":            0,
                "closedNcCount":          0,
                "openFailchainNcCount":   0,
                "ncFlagCount":            0,
                "ncClosedFlagCount":      0,
                "reqSfeWitness":          null,
                "rstatus":                "A",
                "gworkOrderOperStepsPk":  1272968
            }, {
                "workOrder":              "N7.3.18.4",
                "partNumber":             "AA00-57",
                "device":                 "Oven 1",
                "startTime":              this.formatDateAfterSubtractingMins(dateToFrmtDateDetailed, new Date(), 151),
                "duration":               36,
                "stepSn":                 31740,
                "groupId":                2018388,
                "routeRev":               1,
                "operationCode":          "ASSY",
                "stepOrder":              10,
                "altOperation":           "N",
                "operationHours":         0,
                "businessUnit":           "ORA",
                "workCenter":             null,
                "operationStatus":        "S",
                "deptCode":               null,
                "reworkType":             null,
                "processCode":            null,
                "toolNum":                null,
                "priorityOverrideType":   null,
                "skillLevel":             null,
                "launchExternalType":     "N",
                "stepOrderDesc":          null,
                "whoModifiedStep":        "njp",
                "dateModifiedStep":       1530622532000,
                "hostMrpType":            null,
                "hostOrganization":       null,
                "hostLastImportDate":     -2209140000000,
                "hostItemid":             0,
                "stepOrderSub":           1,
                "fromHost":               "F",
                "reworkStep":             "F",
                "stepOrderMtsn":          0,
                "stepOrderAttachmentGrp": 0,
                "opControlInspection":    "F",
                "opControlManufacturing": "F",
                "opControlOsp":           "F",
                "qtyAccepted":            0,
                "qtyScrap":               0,
                "qtyNcr":                 0,
                "qtyMfg":                 0,
                "opcodeRevision":         128,
                "operationDesc":          "Assembly Operation",
                "workOrderQty":           15,
                "ipCompletedQty":         0,
                "prevFailedCount":        0,
                "openNcCount":            0,
                "closedNcCount":          0,
                "openFailchainNcCount":   0,
                "ncFlagCount":            0,
                "ncClosedFlagCount":      0,
                "reqSfeWitness":          null,
                "rstatus":                "A",
                "gworkOrderOperStepsPk":  1272965
            },
            {
                "workOrder":              "N7.3.18.4",
                "partNumber":             "AA00-57",
                "device":                 "Oven 2",
                "startTime":              this.formatDateAfterSubtractingMins(dateToFrmtDateDetailed, new Date(), 249),
                "duration":               20,
                "stepSn":                 31741,
                "groupId":                2018389,
                "routeRev":               1,
                "operationCode":          "T/I",
                "stepOrder":              20,
                "altOperation":           "N",
                "operationHours":         0,
                "businessUnit":           "ORA",
                "workCenter":             null,
                "operationStatus":        "S",
                "deptCode":               null,
                "reworkType":             null,
                "processCode":            null,
                "toolNum":                null,
                "priorityOverrideType":   null,
                "skillLevel":             null,
                "launchExternalType":     "S",
                "stepOrderDesc":          null,
                "whoModifiedStep":        "njp",
                "dateModifiedStep":       1530622532000,
                "hostMrpType":            null,
                "hostOrganization":       null,
                "hostLastImportDate":     -2209140000000,
                "hostItemid":             0,
                "stepOrderSub":           1,
                "fromHost":               "F",
                "reworkStep":             "F",
                "stepOrderMtsn":          0,
                "stepOrderAttachmentGrp": 0,
                "opControlInspection":    "T",
                "opControlManufacturing": "F",
                "opControlOsp":           "F",
                "qtyAccepted":            0,
                "qtyScrap":               0,
                "qtyNcr":                 0,
                "qtyMfg":                 0,
                "opcodeRevision":         1,
                "operationDesc":          null,
                "workOrderQty":           15,
                "ipCompletedQty":         0,
                "prevFailedCount":        0,
                "openNcCount":            0,
                "closedNcCount":          0,
                "openFailchainNcCount":   0,
                "ncFlagCount":            0,
                "ncClosedFlagCount":      0,
                "reqSfeWitness":          null,
                "rstatus":                "A",
                "gworkOrderOperStepsPk":  1272966
            },
            {
                "workOrder":              "N7.3.18.4",
                "partNumber":             "AA00-57",
                "device":                 "Oven 3",
                "startTime":              this.formatDateAfterSubtractingMins(dateToFrmtDateDetailed, new Date(), 183),
                "duration":               62,
                "stepSn":                 31742,
                "groupId":                2018390,
                "routeRev":               1,
                "operationCode":          "FINS",
                "stepOrder":              30,
                "altOperation":           "N",
                "operationHours":         0,
                "businessUnit":           "ORA",
                "workCenter":             null,
                "operationStatus":        "S",
                "deptCode":               null,
                "reworkType":             null,
                "processCode":            null,
                "toolNum":                null,
                "priorityOverrideType":   null,
                "skillLevel":             null,
                "launchExternalType":     "S",
                "stepOrderDesc":          null,
                "whoModifiedStep":        "njp",
                "dateModifiedStep":       1530622532000,
                "hostMrpType":            null,
                "hostOrganization":       null,
                "hostLastImportDate":     -2209140000000,
                "hostItemid":             0,
                "stepOrderSub":           1,
                "fromHost":               "F",
                "reworkStep":             "F",
                "stepOrderMtsn":          0,
                "stepOrderAttachmentGrp": 0,
                "opControlInspection":    "T",
                "opControlManufacturing": "F",
                "opControlOsp":           "F",
                "qtyAccepted":            0,
                "qtyScrap":               0,
                "qtyNcr":                 0,
                "qtyMfg":                 0,
                "opcodeRevision":         1,
                "operationDesc":          null,
                "workOrderQty":           15,
                "ipCompletedQty":         0,
                "prevFailedCount":        0,
                "openNcCount":            0,
                "closedNcCount":          0,
                "openFailchainNcCount":   0,
                "ncFlagCount":            0,
                "ncClosedFlagCount":      0,
                "reqSfeWitness":          null,
                "rstatus":                "A",
                "gworkOrderOperStepsPk":  1272967
            },
            {
                "workOrder":              "N7.3.18.4",
                "partNumber":             "AA00-57",
                "device":                 "Oven 4",
                "startTime":              this.formatDateAfterSubtractingMins(dateToFrmtDateDetailed, new Date(), 108),
                "duration":               77,
                "stepSn":                 31743,
                "groupId":                2018391,
                "routeRev":               1,
                "operationCode":          "DISP",
                "stepOrder":              40,
                "altOperation":           "N",
                "operationHours":         0,
                "businessUnit":           "ORA",
                "workCenter":             null,
                "operationStatus":        "S",
                "deptCode":               null,
                "reworkType":             null,
                "processCode":            null,
                "toolNum":                null,
                "priorityOverrideType":   null,
                "skillLevel":             null,
                "launchExternalType":     "I",
                "stepOrderDesc":          null,
                "whoModifiedStep":        "njp",
                "dateModifiedStep":       1530622532000,
                "hostMrpType":            null,
                "hostOrganization":       null,
                "hostLastImportDate":     -2209140000000,
                "hostItemid":             0,
                "stepOrderSub":           1,
                "fromHost":               "F",
                "reworkStep":             "F",
                "stepOrderMtsn":          0,
                "stepOrderAttachmentGrp": 0,
                "opControlInspection":    "T",
                "opControlManufacturing": "F",
                "opControlOsp":           "F",
                "qtyAccepted":            0,
                "qtyScrap":               0,
                "qtyNcr":                 0,
                "qtyMfg":                 0,
                "opcodeRevision":         3,
                "operationDesc":          "Final Inspection ",
                "workOrderQty":           15,
                "ipCompletedQty":         0,
                "prevFailedCount":        0,
                "openNcCount":            0,
                "closedNcCount":          0,
                "openFailchainNcCount":   0,
                "ncFlagCount":            0,
                "ncClosedFlagCount":      0,
                "reqSfeWitness":          null,
                "rstatus":                "A",
                "gworkOrderOperStepsPk":  1272968
            },

        ];
        return data;
    }
    //
    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new DashboardService(dataService);
    }
}

DashboardService.factory.$inject = [ 'dataService' ];
export default DashboardService;
