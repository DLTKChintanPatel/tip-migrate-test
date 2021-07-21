// LINT_TAG 93ADC85DE6384085E1AAC75F593505B4345B217A07D13B5EBD65B5E9A38EA880
'use strict';
import $log from 'hlog';

class OperationCustomDataCaptureService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getOperationCodeAuditTrail ( params ) {
        return this.dataService.getOperationCodeAuditTrail( params ).then( result => result.data );
    }

    saveOrUpdateOperationCodeData ( params ) {
        return this.dataService.saveOrUpdateOperationCodeData( params ).then( result => result.data );
    }

    getRouteCodeRemplateAndOpenWOWaitingOperationRouting ( params ) {
        return this.dataService.getRouteCodeRemplateAndOpenWOWaitingOperationRouting( params ).then( result => result.data );
    }

    updateRouteCodeTemplateList ( params ) {
        return this.dataService.updateRouteCodeTemplateList( params ).then( result => result.data );
    }

    updateOpenWOWithOperationRoutingRecords ( params ) {
        return this.dataService.updateOpenWOWithOperationRoutingRecords( params ).then( result => result.data );
    }

    getOpRequiredToolsGridList(params) {
        return this.dataService.getOpCriteriaReqToolList(params).then(result => result.data);
    }

    getAuditTrailListGridColumns ( lang ) {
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
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.appliesToRouting == 'T' || data.appliesToRouting == true ) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'passFail',
                "caption":            lang.PASS_OR_FAILED_STATUS_USED,
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.passFail == 'T' || data.passFail == true ) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'warnOfOpenNc',
                "caption":            lang.WARN_OF_OPEN_NC,
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.warnOfOpenNc == 'T' || data.warnOfOpenNc == true ) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'allowProWOpennc',
                "caption":            lang.ALLOW_PROCESS_WITH_OPEN_NC,
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.allowProWOpennc == 'T' || data.allowProWOpennc == true ) ? true : false;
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
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.limitConfigAccess == 'T' || data.limitConfigAccess == true ) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'reqToolUsage',
                "caption":            lang.REQUIRE_TOOL_NUMBER_ENTRY,
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.reqToolUsage == 'T' || data.reqToolUsage == true ) ? true : false;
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
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.appliesToIp == 'T' || data.appliesToIp == true ) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'useAsDevhistRec',
                "caption":            lang.USE_AS_DEVICE_HISTORY_RECORD,
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.useAsDevhistRec == 'T' || data.useAsDevhistRec == true ) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToNc',
                "caption":            lang.APPLIES_TO_NC,
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.appliesToNc == 'T' || data.appliesToNc == true ) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToSpc',
                "caption":            lang.APPLIES_TO_SPC,
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.appliesToSpc == 'T' || data.appliesToSpc == true ) ? true : false;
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
                "alignment":          'center',
                "dataField":          'opControlFromHost',
                "caption":            lang.FROM_HOST,
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.opControlFromHost == 'T' || data.opControlFromHost == true ) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'opControlInspection',
                "caption":            lang.INSPECTION,
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.opControlInspection == 'T' || data.opControlInspection == true ) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'opControlManufacturing',
                "caption":            lang.MANUFACTURING,
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.opControlManufacturing == 'T' || data.opControlManufacturing == true ) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'opControlOsp',
                "caption":            lang.OSP,
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.opControlOsp == 'T' || data.opControlOsp == true ) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'reworkStep',
                "caption":            lang.REWORK_STEP,
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.reworkStep == 'T' || data.reworkStep == true ) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": '',
                "caption":   lang.CUSTOM_DATA_CAPTURE,
                // dataType: 'boolean',
                // calculateCellValue: function (data) {
                //     let cellvalue = (data.opControlManufacturing == 'T' || data.opControlManufacturing == true)? true: false;
                //     return cellvalue;
                // },
            },
            {
                "alignment": 'center',
                "dataField": '',
                "caption":   lang.USE_FOR_FAI_PROCESSING,
                // dataType: 'boolean',
                // calculateCellValue: function (data) {
                //     let cellvalue = (data.opControlManufacturing == 'T' || data.opControlManufacturing == true)? true: false;
                //     return cellvalue;
                // },
            },
        ];
        return columns;
    }

    getOpenWoListGridColumns ( lang ) {
        let columns = [
            {
                "alignment":          'center',
                "dataField":          'selected',
                "caption":            lang.SELECTED,
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.selected == 'T' || data.selected == true ) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function ( rowData, value ) {
                    var newValue = ( value == true ? 'T' : 'F' ) ;
                    this.defaultSetCellValue( rowData, newValue );
                },
                "allowEditing": true
            },
            {
                "alignment":          'center',
                "dataField":          'updated',
                "caption":            lang.UPDATED,
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.updated == 'T' || data.updated == true ) ? true : false;
                    return cellvalue;
                },
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'workOrder',
                "caption":      lang.WORK_ORDER,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'partNumber',
                "caption":      lang.PART_NUMBER,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'routeRev',
                "caption":      lang.ROUTE_REVISION,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'stepOrder',
                "caption":      lang.STEP_ORDER,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'stepOrderDesc',
                "caption":      lang.STEP_ORDER_DESC,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'stepOrderSub',
                "caption":      lang.STEP_ORDER_SUB,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang.BUSINESS_UNIT,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'operationCode',
                "caption":      lang.OPERATION_CODE,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'launchExternalType',
                "caption":      lang.LAUNCH_EXTERNAL_TYPE,
                "allowEditing": false
            },
            {
                "alignment":          'center',
                "dataField":          'opControlInspection',
                "caption":            lang.OP_CONTROL_INSPECTION,
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.opControlInspection == 'T' || data.opControlInspection == true ) ? true : false;
                    return cellvalue;
                },
                "allowEditing": false
            },
            {
                "alignment":          'center',
                "dataField":          'opControlManufacturing',
                "caption":            lang.OP_CONTROL_MANUFACTURING,
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.opControlManufacturing == 'T' || data.opControlManufacturing == true ) ? true : false;
                    return cellvalue;
                },
                "allowEditing": false
            },
            {
                "alignment":          'center',
                "dataField":          'opControlOsp',
                "caption":            lang.OP_CONTROL_OSP,
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.opControlOsp == 'T' || data.opControlOsp == true ) ? true : false;
                    return cellvalue;
                },
                "allowEditing": false
            },
            {
                "alignment":          'center',
                "dataField":          'reworkStep',
                "caption":            lang.REWORK_STEP,
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.reworkStep == 'T' || data.reworkStep == true ) ? true : false;
                    return cellvalue;
                },
                "allowEditing": false
            },

        ];
        return columns;
    }

    getRouteCodeListGridColumns ( lang ) {
        let columns = [
            {
                "alignment":          'center',
                "dataField":          'selected',
                "caption":            lang.SELECTED,
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.selected == 'T' || data.selected == true ) ? true : false;
                    return cellvalue;
                },
                "allowEditing": true
            },
            {
                "alignment":          'center',
                "dataField":          'updated',
                "caption":            lang.UPDATED,
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.updated == 'T' || data.updated == true ) ? true : false;
                    return cellvalue;
                },
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'routeCode',
                "caption":      lang.ROUTE_CODE,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'routeDesc',
                "caption":      lang.ROUTE_DESC,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'routeRev',
                "caption":      lang.ROUTE_REVISION,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'routeNumber',
                "caption":      lang.ROUTE_NUMBER,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'stepOrder',
                "caption":      lang.STEP_ORDER,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'stepOrderDesc',
                "caption":      lang.STEP_ORDER_DESC,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'stepOrderSub',
                "caption":      lang.STEP_ORDER_SUB,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang.BUSINESS_UNIT,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'operationCode',
                "caption":      lang.OPERATION_CODE,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'launchExternalType',
                "caption":      lang.LAUNCH_EXTERNAL_TYPE,
                "allowEditing": false
            },
            {
                "alignment":          'center',
                "dataField":          'opControlInspection',
                "caption":            lang.OP_CONTROL_INSPECTION,
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.opControlInspection == 'T' || data.opControlInspection == true ) ? true : false;
                    return cellvalue;
                },
                "allowEditing": false
            },
            {
                "alignment":          'center',
                "dataField":          'opControlManufacturing',
                "caption":            lang.OP_CONTROL_MANUFACTURING,
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.opControlManufacturing == 'T' || data.opControlManufacturing == true ) ? true : false;
                    return cellvalue;
                },
                "allowEditing": false
            },
            {
                "alignment":          'center',
                "dataField":          'opControlOsp',
                "caption":            lang.OP_CONTROL_OSP,
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.opControlOsp == 'T' || data.opControlOsp == true ) ? true : false;
                    return cellvalue;
                },
                "allowEditing": false
            },
            {
                "alignment":          'center',
                "dataField":          'reworkStep',
                "caption":            lang.REWORK_STEP,
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.reworkStep == 'T' || data.reworkStep == true ) ? true : false;
                    return cellvalue;
                },
                "allowEditing": false
            },

        ];
        return columns;
    }

    getTimeLapseEventListColumns(lang) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'label',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.SEGMENT_NAME,
            },
            {
                "alignment":          'center',
                "dataField":          'elementType',
                "allowEditing":       false,
                "cssClass":           'readonly',
                "caption":            lang.SEGMENT_TYPE,
                "calculateCellValue": function (data) {
                    let cellvalue = null;
                    if (data.elementType == 'datetime')
                        cellvalue = lang.DATE_AND_TIME;
                    else if (data.elementType == 'timeLapseEvent')
                        cellvalue = lang.TIME_LAPSE_EVENT;

                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'warnPriorToFailure',
                "caption":            lang.WARN_PRIOR_TO_FAILURE,
                "cssClass":           'readonly',
                "allowEditing":       false,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.warnPriorToFailure == 'T' || data.warnPriorToFailure == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'warnMinutes',
                "dataType":           'number',
                "cssClass":           'readonly',
                "caption":            lang.WARN_MINUTES,
                "allowEditing":       false,
                "calculateCellValue": function (data) {
                    let cellvalue = data.warnMinutes ? data.warnMinutes : null;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'minDuration',
                "dataType":           'number',
                "cssClass":           'readonly',
                "caption":            lang.MINIMUM_DURATION,
                "allowEditing":       false,
                "calculateCellValue": function (data) {
                    let cellvalue = data.minDuration ? data.minDuration : null;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'maxDuration',
                "dataType":           'number',
                "cssClass":           'readonly',
                "caption":            lang.MAXIMUM_DURATION,
                "allowEditing":       false,
                "calculateCellValue": function (data) {
                    let cellvalue = data.maxDuration ? data.maxDuration : null;
                    return cellvalue;
                }
            },
            {
                "alignment":    'center',
                "dataField":    'operationCodeCollectionPk',
                "dataType":     'text',
                "allowEditing": true,
                "caption":      lang.OPERATION_CODE_COLLECTION,
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "dataType":  'number',
                "caption":   lang.STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'subStepOrder',
                "dataType":  'number',
                "caption":   lang.SUB_STEP_ORDER
            },
            {
                "alignment":    'center',
                "dataField":    'operationCodeEvaluated',
                "dataType":     'text',
                "cssClass":     'readonly',
                "caption":      lang.OPERATION_CODE_EVALUATED,
                "allowEditing": false
            }
        ];
        return columns;
    }

    getInvItemNumberGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'inventoryItemNumber',
                "caption":   lang.INVENTORY_ITEM_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'partDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'shelfLifeExpirationDate',
                "dataType":  'date',
                "caption":   lang.EXPIRATION_DATE
            },
            {
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'dateRevised',
                "caption":   lang.DATE_REVISED
            }
        ];
        return columns;
    }

    findCustomElement(params) {
        return this.dataService.findCustomElement(params).then(result => result.data);
    }

    getAllCustomElements ( params ) {
        return this.dataService.getAllCustomElements( params ).then( result => result.data );
    }

    updateRecordsToElementsRelation ( params ) {
        return this.dataService.updateRecordsToElementsRelation( params ).then( result => result.data );
    }

    static factory ( dataService ) {
        return new OperationCustomDataCaptureService( dataService );
    }
}

OperationCustomDataCaptureService.factory.$inject = [ 'dataService' ];
export default OperationCustomDataCaptureService;

