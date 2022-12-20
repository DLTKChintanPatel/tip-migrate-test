// LINT_TAG 61082AB71F0564D8F9FCDA90D13FDF3853EB607F55E138936E673B7D5755E292
'use strict';
import $log from 'hlog';

class sfeOperationsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    // getOperationsList(request){
    //     return this.dataService.getOperationsList(request).then(result => result.data);
    // }

    // validateUserSkillLevelForOperation(request){
    //     return this.dataService.validateUserSkillLevelForOperation(request).then(result => result.data);
    // }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'operationStatus',
                "caption":      lang.OPERATION_STATUS,
                "cellTemplate": function (container, options) {
                    if ((options.data.openNcCount == 0) && (options.data.closedNcCount > 0)) {
                        container.addClass('tip-purple-background');
                    } else if ((options.data.openNcCount + options.data.closedNcCount) > 0 ) {
                        container.addClass('tip-red-background');
                    } else if (options.data.operationStatus == "W" && ((options.data.openNcCount + options.data.closedNcCount) == 0 )) {
                        if (options.data.launchExternalType == "P") {
                            container.addClass('tip-light-gray-background');
                        } else {
                            container.addClass('tip-light-blue-background');
                        }
                    } else if (options.data.operationStatus == "C" && ((options.data.openNcCount + options.data.closedNcCount) == 0 )) {
                        container.addClass('tip-green-background');
                    } else if (options.data.operationStatus == "S" && ((options.data.openNcCount + options.data.closedNcCount) == 0 )) {
                        container.addClass('tip-yellow-background');
                    } else if (options.data.operationStatus == "S" && (options.data.openFailchainNcCount > 0 )) {
                        container.addClass('tip-orange-background');
                    }
                    //container[0].innerText = options.data.operationStatus ? options.data.operationStatus : "";
                    if (options.data.operationStatus  && options.data.operationStatus == "W") {
                        if (options.data.launchExternalType == "P") {
                            container[0].innerText = lang.PARENT_OPERATION;
                        } else {
                            container[0].innerText = lang.WAITING;
                        }
                    } else if (options.data.operationStatus  && options.data.operationStatus == "S") {
                        container[0].innerText = lang.STARTED;
                    } else if (options.data.operationStatus  && options.data.operationStatus == "C") {
                        container[0].innerText = lang.COMPLETED;
                    } else if (options.data.operationStatus  && options.data.operationStatus == "A") {
                        container[0].innerText = lang.ALTERNATE;
                    }
                },
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "caption":   lang.STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrderDesc',
                "caption":   lang.STEP_ORDER_DESC
            },
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang.OPERATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'altOperation',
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
                "dataField":          'preventIfPriorIncomplete',
                "caption":            lang.PREVENT_PROCESSING_IF_PRIOR_OPERATIONS_ARE_INCOMPLETE,
                "allowEditing":       false,
                "dataType":           'boolean',
                "width":              190,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.preventIfPriorIncomplete == 'T' || data.preventIfPriorIncomplete == true) ? true : false;
                    return cellvalue;
                }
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
                "alignment":          'center',
                "dataField":          'opControlManufacturing',
                "caption":            lang.MANUFACTURING,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.opControlManufacturing == 'T' || data.opControlManufacturing == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'opControlOsp',
                "caption":            lang.OSP,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.opControlOsp == 'T' || data.opControlOsp == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'reworkStep',
                "caption":            lang.REWORK_STEP,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.reworkStep == 'T' || data.reworkStep == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment": 'center',
                "dataField": 'reworkType',
                "caption":   lang.REWORK_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'deptCode',
                "caption":   lang.DEPARTMENT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'workCenter',
                "caption":   lang.WORK_CENTER
            },
            {
                "alignment": 'center',
                "dataField": 'operationHours',
                "caption":   lang.OPERATION_HOURS
            },
            {
                "alignment": 'center',
                "dataField": 'altOperation',
                "caption":   lang.ALTERNATE_OPERATION
            },
            {
                "alignment": 'center',
                "dataField": 'priorityOverrideType',
                "caption":   lang.PRIORITY_OVERRIDE_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'mfgPercentageCmplt',
                "caption":   lang.MFG_PERCENTAGE_COMPLETE,
            }
        ];
        return columns;
    }

    static factory(dataService) {
        return new sfeOperationsService(dataService);
    }
}

sfeOperationsService.factory.$inject = [ 'dataService' ];
export default sfeOperationsService;
