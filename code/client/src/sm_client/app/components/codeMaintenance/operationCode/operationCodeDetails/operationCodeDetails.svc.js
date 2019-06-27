// LINT_TAG BD984AAE76D54B8E3B93BED8ECE25F7C6FC151C7FCD0526070CAB86CBEAABBE6
'use strict';
import $log from 'hlog';

class OperationCodeDetailsService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getOperationCodeAuditTrail(params) {
        return this.dataService.getOperationCodeAuditTrail(params).then(result => result.data);
    }

    saveOrUpdateOperationCodeData(params) {
        return this.dataService.saveOrUpdateOperationCodeData(params).then(result => result.data);
    }

    getRouteCodeRemplateAndOpenWOWaitingOperationRouting(params) {
        return this.dataService.getRouteCodeRemplateAndOpenWOWaitingOperationRouting(params).then(result => result.data);
    }

    updateRouteCodeTemplateList(params) {
        return this.dataService.updateRouteCodeTemplateList(params).then(result => result.data);
    }

    updateOpenWOWithOperationRoutingRecords(params) {
        return this.dataService.updateOpenWOWithOperationRoutingRecords(params).then(result => result.data);
    }

    getAuditTrailListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang.OPERATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'operationDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'routeCode',
                "caption":   lang.ROUTE_CODE
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToRouting',
                "caption":            lang.APPLIES_TO_SN,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToRouting == 'T' || data.appliesToRouting == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'passFail',
                "caption":            lang.PASS_OR_FAILED_STATUS_USED,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.passFail == 'T' || data.passFail == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'warnOfOpenNc',
                "caption":            lang.WARN_OF_OPEN_NC,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.warnOfOpenNc == 'T' || data.warnOfOpenNc == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'allowProWOpennc',
                "caption":            lang.ALLOW_PROCESS_WITH_OPEN_NC,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.allowProWOpennc == 'T' || data.allowProWOpennc == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'operationOrder',
                "caption":   lang.DISPLAY_ORDER
            },
            {
                "alignment":          'center',
                "dataField":          'limitConfigAccess',
                "caption":            lang.LIMIT_ACCESS_TO_CONFIGURATION_RECORDS_USING_THIS_OPERATION_CODE,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.limitConfigAccess == 'T' || data.limitConfigAccess == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'reqToolUsage',
                "caption":            lang.REQUIRE_TOOL_NUMBER_ENTRY,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.reqToolUsage == 'T' || data.reqToolUsage == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'minToolsRequired',
                "caption":   lang.MINIMUM_NUMBER_OF_TOOL_REQUIRED
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToIp',
                "caption":            lang.APPLIES_TO_IP,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToIp == 'T' || data.appliesToIp == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'useAsDevhistRec',
                "caption":            lang.USE_AS_DEVICE_HISTORY_RECORD,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.useAsDevhistRec == 'T' || data.useAsDevhistRec == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToNc',
                "caption":            lang.APPLIES_TO_NC,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToNc == 'T' || data.appliesToNc == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToSpc',
                "caption":            lang.APPLIES_TO_SPC,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToSpc == 'T' || data.appliesToSpc == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'launchExternalType',
                "caption":   lang.OPERATION_METHOD
            },
            {
                "alignment": 'center',
                "dataField": 'revision',
                "caption":   lang.REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'date',
                "caption":   lang.DATE_MODIFIED
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.WHO_MODIFIED
            },
            {
                "alignment":          'center',
                "dataField":          'opControlFromHost',
                "caption":            lang.FROM_HOST,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.opControlFromHost == 'T' || data.opControlFromHost == true) ? true : false;
                    return cellvalue;
                },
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
                },
            },
            {
                "alignment":          'center',
                "dataField":          'useForFaiProcessing',
                "caption":            lang.USE_FOR_FAI_PROCESSING,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.useForFaiProcessing == 'T' || data.useForFaiProcessing == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'reqSfeWitness',
                "caption":            lang.SFE_OP_WITNESS_REQUIRED,
                "dataType":           'string',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.reqSfeWitness ? data.reqSfeWitness : 'N');
                    return cellvalue;
                },
            }
        ];
        return columns;
    }

    getrequiredToolsGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'assetName',
                "caption":   lang.ASSET_NUMBER_ASSET_FAMILY
            },
            {
                "alignment":    'center',
                "dataField":    'assetType',
                "allowEditing": false,
                "caption":      lang.ASSET_TYPE
            } ];
        return columns;
    }

    getOpRequiredToolsGridList(params) {
        return this.dataService.getOpCriteriaReqToolList(params).then(result => result.data);
    }
    static factory (dataService) {
        return new OperationCodeDetailsService(dataService);
    }
}

OperationCodeDetailsService.factory.$inject = [ 'dataService' ];
export default OperationCodeDetailsService;

