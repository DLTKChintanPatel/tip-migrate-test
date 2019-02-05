// LINT_TAG 59D9A59D0529563D96521B98AA306C41F7517AEFE61C0F98CEDCF096D9BE20D3
'use strict';
import $log from 'hlog';
import lodash from 'lodash';


class DashboardService {

    constructor(dataService) {
        this.dataservice = dataService;
        this.dashboardGridData = null;
    }

    getSupplierDashboard(params){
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
        // var dummyData =  [
        //     {
        //         "xAxisField": 8,
        //         "Time": "2018-01-24 14:49:34.0",
        //         "key":76
        //     },
        //     {
        //         "xAxisField": 15,
        //         "Time": "2018-02-24 14:49:34.0",
        //         "key":76
        //     },
        //     {
        //         "xAxisField": 26,
        //         "Time": "2018-03-24 14:49:34.0",
        //         "key":76
        //     },
        //     {
        //         "xAxisField": 5,
        //         "Time": "2018-04-24 14:49:34.0",
        //         "key":76
        //     }
        // ];
        // return {
        //     then: function (cb) {
        //         cb(dummyData);
        //     }
        // };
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
        // var dummyData = {
        //     data: [
        //         {
        //             column1: 'MAINTENANC.SUPPLIES',
        //             column2: 5
        //         },
        //         {
        //             column1: 'JDJ_SUPPLIES',
        //             column2: 3
        //         },
        //         {
        //             column1: 'ANAND-COMMODITY',
        //             column2: 28
        //         },
        //         {
        //             column1: 'EQUIPMENT.A/V',
        //             column2: 4
        //         }
        //     ],
        //     headers: [ 'column1', 'column2' ],
        //     displayKeys: [ 'Column One', 'Column Two' ]
        // };
        // // return dummyData;
        // return {
        //     then: function (cb) {
        //         cb(dummyData);
        //     }
        // }
        return this.dataservice.getDrillDownData(params).then(result => result.data);
    }

    getActionCountGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'loginid',
                "caption": lang.LOGIN_ID
            },
            {
                "alignment": 'center',
                "dataField": 'name',
                "caption": lang.NAME
            },
            {
                "alignment": 'center',
                "dataField": 'ncCount',
                "caption": lang.NC_ABBR
            },
            {
                "alignment": 'center',
                "dataField": 'ncTaskCount',
                "caption": lang.NC_TASKS
            },
            {
                "alignment": 'center',
                "dataField": 'caCount',
                "caption": lang.CA_ABBR
            },
            {
                "alignment": 'center',
                "dataField": 'caTaskCount',
                "caption": lang.CA_TASKS
            },
            {
                "alignment": 'center',
                "dataField": 'chCount',
                "caption": lang.CH_ABBR
            },
            {
                "alignment": 'center',
                "dataField": 'amCount',
                "caption": lang.AM_ABBR
            },
            {
                "alignment": 'center',
                "dataField": 'dmCount',
                "caption": lang.DM_ABBR
            },
            {
                "alignment": 'center',
                "dataField": 'ipCritCount',
                "caption": lang.IP_CRITERIA
            },
            {
                "alignment": 'center',
                "dataField": 'riCritCount',
                "caption": lang.RI_CRITERIA
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption": lang.BUSINESS_UNIT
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
                "caption": lang.WORK_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption": lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "caption": lang.STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'operationStatus',
                "caption": lang.OPERATION_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "caption": lang.STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'device',
                "caption": 'Device'
            },
            {
                "alignment": 'center',
                "dataField": 'startTime',
                "dataType": 'text',
                "caption": lang.START_TIME
            },
            {
                "alignment": 'center',
                "dataField": 'duration',
                "caption": 'Time Remaining (Mins)',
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
                "caption": lang.OPERATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'launchExternalType',
                "caption": lang.OPERATION_METHOD
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrderSub',
                "caption": lang.SUB_STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'qtyMfg',
                "caption": lang.MFG_COMPLETION_QTY
            },
            {
                "alignment": 'center',
                "dataField": 'qtyAccepted',
                "caption": lang.ACCEPTED_QTY
            },
            {
                "alignment": 'center',
                "dataField": 'qtyScrap',
                "caption": lang.SCRAPPED_QTY
            },
            {
                "alignment": 'center',
                "dataField": 'qtyNcr',
                "caption": lang.NCR_QTY
            },
            {
                "alignment": 'center',
                "dataField": 'workOrderQty',
                "caption": lang.TOTAL_QTY
            },
            {
                "alignment": 'center',
                "dataField": 'opControlInspection',
                "caption": lang.INSPECTION,
                "dataType": 'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.opControlInspection == 'T' || data.opControlInspection == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'altOperation',
                "caption": lang.ALTERNATE_OPERATION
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
                "workOrder": "N7.3.18.2",
                "partNumber": "AA00-55",
                "device": "Oven 1",
                "startTime": this.formatDateAfterSubtractingMins(dateToFrmtDateDetailed, new Date(), 125),
                "duration": 19,
                "stepSn": 31740,
                "groupId": 2018388,
                "routeRev": 1,
                "operationCode": "ASSY",
                "stepOrder": 10,
                "altOperation": "N",
                "operationHours": 0,
                "businessUnit": "ORA",
                "workCenter": null,
                "operationStatus": "S",
                "deptCode": null,
                "reworkType": null,
                "processCode": null,
                "toolNum": null,
                "priorityOverrideType": null,
                "skillLevel": null,
                "launchExternalType": "N",
                "stepOrderDesc": null,
                "whoModifiedStep": "njp",
                "dateModifiedStep": 1530622532000,
                "hostMrpType": null,
                "hostOrganization": null,
                "hostLastImportDate": -2209140000000,
                "hostItemid": 0,
                "stepOrderSub": 1,
                "fromHost": "F",
                "reworkStep": "F",
                "stepOrderMtsn": 0,
                "stepOrderAttachmentGrp": 0,
                "opControlInspection": "F",
                "opControlManufacturing": "F",
                "opControlOsp": "F",
                "qtyAccepted": 0,
                "qtyScrap": 0,
                "qtyNcr": 0,
                "qtyMfg": 0,
                "opcodeRevision": 128,
                "operationDesc": "Assembly Operation",
                "workOrderQty": 15,
                "ipCompletedQty": 0,
                "prevFailedCount": 0,
                "openNcCount": 0,
                "closedNcCount": 0,
                "openFailchainNcCount": 0,
                "ncFlagCount": 0,
                "ncClosedFlagCount": 0,
                "reqSfeWitness": null,
                "rstatus": "A",
                "gworkOrderOperStepsPk": 1272965
            },
            {
                "workOrder": "N7.3.18.2",
                "partNumber": "AA00-55",
                "device": "Oven 2",
                "startTime": this.formatDateAfterSubtractingMins(dateToFrmtDateDetailed, new Date(), 133),
                "duration": 27,
                "stepSn": 31741,
                "groupId": 2018389,
                "routeRev": 1,
                "operationCode": "T/I",
                "stepOrder": 20,
                "altOperation": "N",
                "operationHours": 0,
                "businessUnit": "ORA",
                "workCenter": null,
                "operationStatus": "S",
                "deptCode": null,
                "reworkType": null,
                "processCode": null,
                "toolNum": null,
                "priorityOverrideType": null,
                "skillLevel": null,
                "launchExternalType": "S",
                "stepOrderDesc": null,
                "whoModifiedStep": "njp",
                "dateModifiedStep": 1530622532000,
                "hostMrpType": null,
                "hostOrganization": null,
                "hostLastImportDate": -2209140000000,
                "hostItemid": 0,
                "stepOrderSub": 1,
                "fromHost": "F",
                "reworkStep": "F",
                "stepOrderMtsn": 0,
                "stepOrderAttachmentGrp": 0,
                "opControlInspection": "T",
                "opControlManufacturing": "F",
                "opControlOsp": "F",
                "qtyAccepted": 0,
                "qtyScrap": 0,
                "qtyNcr": 0,
                "qtyMfg": 0,
                "opcodeRevision": 1,
                "operationDesc": null,
                "workOrderQty": 15,
                "ipCompletedQty": 0,
                "prevFailedCount": 0,
                "openNcCount": 0,
                "closedNcCount": 0,
                "openFailchainNcCount": 0,
                "ncFlagCount": 0,
                "ncClosedFlagCount": 0,
                "reqSfeWitness": null,
                "rstatus": "A",
                "gworkOrderOperStepsPk": 1272966
            },
            {
                "workOrder": "N7.3.18.2",
                "partNumber": "AA00-55",
                "device": "Oven 3",
                "startTime": this.formatDateAfterSubtractingMins(dateToFrmtDateDetailed, new Date(), 201),
                "duration": -11,
                "stepSn": 31742,
                "groupId": 2018390,
                "routeRev": 1,
                "operationCode": "FINS",
                "stepOrder": 30,
                "altOperation": "N",
                "operationHours": 0,
                "businessUnit": "ORA",
                "workCenter": null,
                "operationStatus": "S",
                "deptCode": null,
                "reworkType": null,
                "processCode": null,
                "toolNum": null,
                "priorityOverrideType": null,
                "skillLevel": null,
                "launchExternalType": "S",
                "stepOrderDesc": null,
                "whoModifiedStep": "njp",
                "dateModifiedStep": 1530622532000,
                "hostMrpType": null,
                "hostOrganization": null,
                "hostLastImportDate": -2209140000000,
                "hostItemid": 0,
                "stepOrderSub": 1,
                "fromHost": "F",
                "reworkStep": "F",
                "stepOrderMtsn": 0,
                "stepOrderAttachmentGrp": 0,
                "opControlInspection": "T",
                "opControlManufacturing": "F",
                "opControlOsp": "F",
                "qtyAccepted": 0,
                "qtyScrap": 0,
                "qtyNcr": 0,
                "qtyMfg": 0,
                "opcodeRevision": 1,
                "operationDesc": null,
                "workOrderQty": 15,
                "ipCompletedQty": 0,
                "prevFailedCount": 0,
                "openNcCount": 0,
                "closedNcCount": 0,
                "openFailchainNcCount": 0,
                "ncFlagCount": 0,
                "ncClosedFlagCount": 0,
                "reqSfeWitness": null,
                "rstatus": "A",
                "gworkOrderOperStepsPk": 1272967
            },
            {
                "workOrder": "N7.3.18.2",
                "partNumber": "AA00-55",
                "device": "Oven 4",
                "startTime": this.formatDateAfterSubtractingMins(dateToFrmtDateDetailed, new Date(), 272),
                "duration": 53,
                "stepSn": 31743,
                "groupId": 2018391,
                "routeRev": 1,
                "operationCode": "DISP",
                "stepOrder": 40,
                "altOperation": "N",
                "operationHours": 0,
                "businessUnit": "ORA",
                "workCenter": null,
                "operationStatus": "S",
                "deptCode": null,
                "reworkType": null,
                "processCode": null,
                "toolNum": null,
                "priorityOverrideType": null,
                "skillLevel": null,
                "launchExternalType": "I",
                "stepOrderDesc": null,
                "whoModifiedStep": "njp",
                "dateModifiedStep": 1530622532000,
                "hostMrpType": null,
                "hostOrganization": null,
                "hostLastImportDate": -2209140000000,
                "hostItemid": 0,
                "stepOrderSub": 1,
                "fromHost": "F",
                "reworkStep": "F",
                "stepOrderMtsn": 0,
                "stepOrderAttachmentGrp": 0,
                "opControlInspection": "T",
                "opControlManufacturing": "F",
                "opControlOsp": "F",
                "qtyAccepted": 0,
                "qtyScrap": 0,
                "qtyNcr": 0,
                "qtyMfg": 0,
                "opcodeRevision": 3,
                "operationDesc": "Final Inspection ",
                "workOrderQty": 15,
                "ipCompletedQty": 0,
                "prevFailedCount": 0,
                "openNcCount": 0,
                "closedNcCount": 0,
                "openFailchainNcCount": 0,
                "ncFlagCount": 0,
                "ncClosedFlagCount": 0,
                "reqSfeWitness": null,
                "rstatus": "A",
                "gworkOrderOperStepsPk": 1272968
            }, {
                "workOrder": "N7.3.18.3",
                "partNumber": "AA00-56",
                "device": "Oven 1",
                "startTime": this.formatDateAfterSubtractingMins(dateToFrmtDateDetailed, new Date(), 311),
                "duration": 43,
                "stepSn": 31740,
                "groupId": 2018388,
                "routeRev": 1,
                "operationCode": "ASSY",
                "stepOrder": 10,
                "altOperation": "N",
                "operationHours": 0,
                "businessUnit": "ORA",
                "workCenter": null,
                "operationStatus": "S",
                "deptCode": null,
                "reworkType": null,
                "processCode": null,
                "toolNum": null,
                "priorityOverrideType": null,
                "skillLevel": null,
                "launchExternalType": "N",
                "stepOrderDesc": null,
                "whoModifiedStep": "njp",
                "dateModifiedStep": 1530622532000,
                "hostMrpType": null,
                "hostOrganization": null,
                "hostLastImportDate": -2209140000000,
                "hostItemid": 0,
                "stepOrderSub": 1,
                "fromHost": "F",
                "reworkStep": "F",
                "stepOrderMtsn": 0,
                "stepOrderAttachmentGrp": 0,
                "opControlInspection": "F",
                "opControlManufacturing": "F",
                "opControlOsp": "F",
                "qtyAccepted": 0,
                "qtyScrap": 0,
                "qtyNcr": 0,
                "qtyMfg": 0,
                "opcodeRevision": 128,
                "operationDesc": "Assembly Operation",
                "workOrderQty": 15,
                "ipCompletedQty": 0,
                "prevFailedCount": 0,
                "openNcCount": 0,
                "closedNcCount": 0,
                "openFailchainNcCount": 0,
                "ncFlagCount": 0,
                "ncClosedFlagCount": 0,
                "reqSfeWitness": null,
                "rstatus": "A",
                "gworkOrderOperStepsPk": 1272965
            },
            {
                "workOrder": "N7.3.18.3",
                "partNumber": "AA00-56",
                "device": "Oven 2",
                "startTime": this.formatDateAfterSubtractingMins(dateToFrmtDateDetailed, new Date(), 329),
                "duration": 29,
                "stepSn": 31741,
                "groupId": 2018389,
                "routeRev": 1,
                "operationCode": "T/I",
                "stepOrder": 20,
                "altOperation": "N",
                "operationHours": 0,
                "businessUnit": "ORA",
                "workCenter": null,
                "operationStatus": "S",
                "deptCode": null,
                "reworkType": null,
                "processCode": null,
                "toolNum": null,
                "priorityOverrideType": null,
                "skillLevel": null,
                "launchExternalType": "S",
                "stepOrderDesc": null,
                "whoModifiedStep": "njp",
                "dateModifiedStep": 1530622532000,
                "hostMrpType": null,
                "hostOrganization": null,
                "hostLastImportDate": -2209140000000,
                "hostItemid": 0,
                "stepOrderSub": 1,
                "fromHost": "F",
                "reworkStep": "F",
                "stepOrderMtsn": 0,
                "stepOrderAttachmentGrp": 0,
                "opControlInspection": "T",
                "opControlManufacturing": "F",
                "opControlOsp": "F",
                "qtyAccepted": 0,
                "qtyScrap": 0,
                "qtyNcr": 0,
                "qtyMfg": 0,
                "opcodeRevision": 1,
                "operationDesc": null,
                "workOrderQty": 15,
                "ipCompletedQty": 0,
                "prevFailedCount": 0,
                "openNcCount": 0,
                "closedNcCount": 0,
                "openFailchainNcCount": 0,
                "ncFlagCount": 0,
                "ncClosedFlagCount": 0,
                "reqSfeWitness": null,
                "rstatus": "A",
                "gworkOrderOperStepsPk": 1272966
            },
            {
                "workOrder": "N7.3.18.3",
                "partNumber": "AA00-56",
                "device": "Oven 3",
                "startTime": this.formatDateAfterSubtractingMins(dateToFrmtDateDetailed, new Date(), 167),
                "duration": 100,
                "stepSn": 31742,
                "groupId": 2018390,
                "routeRev": 1,
                "operationCode": "FINS",
                "stepOrder": 30,
                "altOperation": "N",
                "operationHours": 0,
                "businessUnit": "ORA",
                "workCenter": null,
                "operationStatus": "S",
                "deptCode": null,
                "reworkType": null,
                "processCode": null,
                "toolNum": null,
                "priorityOverrideType": null,
                "skillLevel": null,
                "launchExternalType": "S",
                "stepOrderDesc": null,
                "whoModifiedStep": "njp",
                "dateModifiedStep": 1530622532000,
                "hostMrpType": null,
                "hostOrganization": null,
                "hostLastImportDate": -2209140000000,
                "hostItemid": 0,
                "stepOrderSub": 1,
                "fromHost": "F",
                "reworkStep": "F",
                "stepOrderMtsn": 0,
                "stepOrderAttachmentGrp": 0,
                "opControlInspection": "T",
                "opControlManufacturing": "F",
                "opControlOsp": "F",
                "qtyAccepted": 0,
                "qtyScrap": 0,
                "qtyNcr": 0,
                "qtyMfg": 0,
                "opcodeRevision": 1,
                "operationDesc": null,
                "workOrderQty": 15,
                "ipCompletedQty": 0,
                "prevFailedCount": 0,
                "openNcCount": 0,
                "closedNcCount": 0,
                "openFailchainNcCount": 0,
                "ncFlagCount": 0,
                "ncClosedFlagCount": 0,
                "reqSfeWitness": null,
                "rstatus": "A",
                "gworkOrderOperStepsPk": 1272967
            },
            {
                "workOrder": "N7.3.18.3",
                "partNumber": "AA00-56",
                "device": "Oven 4",
                "startTime": this.formatDateAfterSubtractingMins(dateToFrmtDateDetailed, new Date(), 139),
                "duration": 43,
                "stepSn": 31743,
                "groupId": 2018391,
                "routeRev": 1,
                "operationCode": "DISP",
                "stepOrder": 40,
                "altOperation": "N",
                "operationHours": 0,
                "businessUnit": "ORA",
                "workCenter": null,
                "operationStatus": "S",
                "deptCode": null,
                "reworkType": null,
                "processCode": null,
                "toolNum": null,
                "priorityOverrideType": null,
                "skillLevel": null,
                "launchExternalType": "I",
                "stepOrderDesc": null,
                "whoModifiedStep": "njp",
                "dateModifiedStep": 1530622532000,
                "hostMrpType": null,
                "hostOrganization": null,
                "hostLastImportDate": -2209140000000,
                "hostItemid": 0,
                "stepOrderSub": 1,
                "fromHost": "F",
                "reworkStep": "F",
                "stepOrderMtsn": 0,
                "stepOrderAttachmentGrp": 0,
                "opControlInspection": "T",
                "opControlManufacturing": "F",
                "opControlOsp": "F",
                "qtyAccepted": 0,
                "qtyScrap": 0,
                "qtyNcr": 0,
                "qtyMfg": 0,
                "opcodeRevision": 3,
                "operationDesc": "Final Inspection ",
                "workOrderQty": 15,
                "ipCompletedQty": 0,
                "prevFailedCount": 0,
                "openNcCount": 0,
                "closedNcCount": 0,
                "openFailchainNcCount": 0,
                "ncFlagCount": 0,
                "ncClosedFlagCount": 0,
                "reqSfeWitness": null,
                "rstatus": "A",
                "gworkOrderOperStepsPk": 1272968
            }, {
                "workOrder": "N7.3.18.4",
                "partNumber": "AA00-57",
                "device": "Oven 1",
                "startTime": this.formatDateAfterSubtractingMins(dateToFrmtDateDetailed, new Date(), 151),
                "duration": 36,
                "stepSn": 31740,
                "groupId": 2018388,
                "routeRev": 1,
                "operationCode": "ASSY",
                "stepOrder": 10,
                "altOperation": "N",
                "operationHours": 0,
                "businessUnit": "ORA",
                "workCenter": null,
                "operationStatus": "S",
                "deptCode": null,
                "reworkType": null,
                "processCode": null,
                "toolNum": null,
                "priorityOverrideType": null,
                "skillLevel": null,
                "launchExternalType": "N",
                "stepOrderDesc": null,
                "whoModifiedStep": "njp",
                "dateModifiedStep": 1530622532000,
                "hostMrpType": null,
                "hostOrganization": null,
                "hostLastImportDate": -2209140000000,
                "hostItemid": 0,
                "stepOrderSub": 1,
                "fromHost": "F",
                "reworkStep": "F",
                "stepOrderMtsn": 0,
                "stepOrderAttachmentGrp": 0,
                "opControlInspection": "F",
                "opControlManufacturing": "F",
                "opControlOsp": "F",
                "qtyAccepted": 0,
                "qtyScrap": 0,
                "qtyNcr": 0,
                "qtyMfg": 0,
                "opcodeRevision": 128,
                "operationDesc": "Assembly Operation",
                "workOrderQty": 15,
                "ipCompletedQty": 0,
                "prevFailedCount": 0,
                "openNcCount": 0,
                "closedNcCount": 0,
                "openFailchainNcCount": 0,
                "ncFlagCount": 0,
                "ncClosedFlagCount": 0,
                "reqSfeWitness": null,
                "rstatus": "A",
                "gworkOrderOperStepsPk": 1272965
            },
            {
                "workOrder": "N7.3.18.4",
                "partNumber": "AA00-57",
                "device": "Oven 2",
                "startTime": this.formatDateAfterSubtractingMins(dateToFrmtDateDetailed, new Date(), 249),
                "duration": 20,
                "stepSn": 31741,
                "groupId": 2018389,
                "routeRev": 1,
                "operationCode": "T/I",
                "stepOrder": 20,
                "altOperation": "N",
                "operationHours": 0,
                "businessUnit": "ORA",
                "workCenter": null,
                "operationStatus": "S",
                "deptCode": null,
                "reworkType": null,
                "processCode": null,
                "toolNum": null,
                "priorityOverrideType": null,
                "skillLevel": null,
                "launchExternalType": "S",
                "stepOrderDesc": null,
                "whoModifiedStep": "njp",
                "dateModifiedStep": 1530622532000,
                "hostMrpType": null,
                "hostOrganization": null,
                "hostLastImportDate": -2209140000000,
                "hostItemid": 0,
                "stepOrderSub": 1,
                "fromHost": "F",
                "reworkStep": "F",
                "stepOrderMtsn": 0,
                "stepOrderAttachmentGrp": 0,
                "opControlInspection": "T",
                "opControlManufacturing": "F",
                "opControlOsp": "F",
                "qtyAccepted": 0,
                "qtyScrap": 0,
                "qtyNcr": 0,
                "qtyMfg": 0,
                "opcodeRevision": 1,
                "operationDesc": null,
                "workOrderQty": 15,
                "ipCompletedQty": 0,
                "prevFailedCount": 0,
                "openNcCount": 0,
                "closedNcCount": 0,
                "openFailchainNcCount": 0,
                "ncFlagCount": 0,
                "ncClosedFlagCount": 0,
                "reqSfeWitness": null,
                "rstatus": "A",
                "gworkOrderOperStepsPk": 1272966
            },
            {
                "workOrder": "N7.3.18.4",
                "partNumber": "AA00-57",
                "device": "Oven 3",
                "startTime": this.formatDateAfterSubtractingMins(dateToFrmtDateDetailed, new Date(), 183),
                "duration": 62,
                "stepSn": 31742,
                "groupId": 2018390,
                "routeRev": 1,
                "operationCode": "FINS",
                "stepOrder": 30,
                "altOperation": "N",
                "operationHours": 0,
                "businessUnit": "ORA",
                "workCenter": null,
                "operationStatus": "S",
                "deptCode": null,
                "reworkType": null,
                "processCode": null,
                "toolNum": null,
                "priorityOverrideType": null,
                "skillLevel": null,
                "launchExternalType": "S",
                "stepOrderDesc": null,
                "whoModifiedStep": "njp",
                "dateModifiedStep": 1530622532000,
                "hostMrpType": null,
                "hostOrganization": null,
                "hostLastImportDate": -2209140000000,
                "hostItemid": 0,
                "stepOrderSub": 1,
                "fromHost": "F",
                "reworkStep": "F",
                "stepOrderMtsn": 0,
                "stepOrderAttachmentGrp": 0,
                "opControlInspection": "T",
                "opControlManufacturing": "F",
                "opControlOsp": "F",
                "qtyAccepted": 0,
                "qtyScrap": 0,
                "qtyNcr": 0,
                "qtyMfg": 0,
                "opcodeRevision": 1,
                "operationDesc": null,
                "workOrderQty": 15,
                "ipCompletedQty": 0,
                "prevFailedCount": 0,
                "openNcCount": 0,
                "closedNcCount": 0,
                "openFailchainNcCount": 0,
                "ncFlagCount": 0,
                "ncClosedFlagCount": 0,
                "reqSfeWitness": null,
                "rstatus": "A",
                "gworkOrderOperStepsPk": 1272967
            },
            {
                "workOrder": "N7.3.18.4",
                "partNumber": "AA00-57",
                "device": "Oven 4",
                "startTime": this.formatDateAfterSubtractingMins(dateToFrmtDateDetailed, new Date(), 108),
                "duration": 77,
                "stepSn": 31743,
                "groupId": 2018391,
                "routeRev": 1,
                "operationCode": "DISP",
                "stepOrder": 40,
                "altOperation": "N",
                "operationHours": 0,
                "businessUnit": "ORA",
                "workCenter": null,
                "operationStatus": "S",
                "deptCode": null,
                "reworkType": null,
                "processCode": null,
                "toolNum": null,
                "priorityOverrideType": null,
                "skillLevel": null,
                "launchExternalType": "I",
                "stepOrderDesc": null,
                "whoModifiedStep": "njp",
                "dateModifiedStep": 1530622532000,
                "hostMrpType": null,
                "hostOrganization": null,
                "hostLastImportDate": -2209140000000,
                "hostItemid": 0,
                "stepOrderSub": 1,
                "fromHost": "F",
                "reworkStep": "F",
                "stepOrderMtsn": 0,
                "stepOrderAttachmentGrp": 0,
                "opControlInspection": "T",
                "opControlManufacturing": "F",
                "opControlOsp": "F",
                "qtyAccepted": 0,
                "qtyScrap": 0,
                "qtyNcr": 0,
                "qtyMfg": 0,
                "opcodeRevision": 3,
                "operationDesc": "Final Inspection ",
                "workOrderQty": 15,
                "ipCompletedQty": 0,
                "prevFailedCount": 0,
                "openNcCount": 0,
                "closedNcCount": 0,
                "openFailchainNcCount": 0,
                "ncFlagCount": 0,
                "ncClosedFlagCount": 0,
                "reqSfeWitness": null,
                "rstatus": "A",
                "gworkOrderOperStepsPk": 1272968
            },

        ]
        return data;
    }
//
    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new DashboardService(dataService);
    }
}

DashboardService.factory.$inject = ['dataService'];
export default DashboardService;
