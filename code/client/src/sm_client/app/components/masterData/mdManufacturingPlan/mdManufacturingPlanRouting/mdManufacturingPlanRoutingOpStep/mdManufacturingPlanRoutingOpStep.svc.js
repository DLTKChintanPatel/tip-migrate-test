// LINT_TAG B9F9B4F94115495FF5E1ABB5C5782AFFB0A7687B5343D8DD4202B1853A44BC95
'use strict';

class MdManufacturingPlanRoutingOpStepService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [ {
            "alignment":     'center',
            "dataField":     'stepOrder',
            "caption":       lang.STEP_ORDER,
            "editorOptions": {
                "max": 9999999999,
                "min": -9999999999
            }
        },
        {
            "alignment": 'center',
            "dataField": 'stepOrderDesc',
            "caption":   lang.STEP_ORDER_DESCRIPTION
        },
        {
            "alignment":     'center',
            "dataField":     'stepOrderSub',
            "caption":       lang.SUB_STEP_ORDER,
            "editorOptions": {
                "max": 9999999999,
                "min": -9999999999
            }
        },
        {
            "alignment":    'center',
            "dataField":    'operationCode',
            "caption":      lang.OPERATION_CODE,
            "allowEditing": false
        },
        {
            "alignment":    'center',
            "dataField":    'operationDesc',
            "allowEditing": false,
            "caption":      lang.OPERATION_CODE_DESCRIPTION
        },
        {
            "alignment":          'center',
            "dataField":          'commonOperation',
            "caption":            lang.COMMON_OPERATION,
            "allowEditing":       false,
            "dataType":           'boolean',
            "cssClass":           'readonly',
            "calculateCellValue": function (data) {
                if (!data) return false;
                let cellvalue = (data.commonOperation == 'T' || data.commonOperation == true) ? true : false;
                return cellvalue;
            },
        },
        {
            "alignment": 'center',
            "dataField": 'launchExternalType',
            "caption":   lang.OPERATION_METHOD
        },
        {
            "alignment":          'center',
            "dataField":          'opControlInspection',
            "caption":            lang.INSPECTION,
            "dataType":           'boolean',
            "calculateCellValue": function (data) {
                if (!data) return false;
                let cellvalue = (data.opControlInspection == 'T' || data.opControlInspection == true) ? true : false;
                return cellvalue;
            },
            "cssClass": function (data) {
                if (!data) return '';
                if (data.launchExternalType == 'P') {
                    return 'readonly';
                } else {
                    return '';
                }
            },
        },
        {
            "alignment":          'center',
            "dataField":          'opControlManufacturing',
            "caption":            lang.MANUFACTURING,
            "dataType":           'boolean',
            "calculateCellValue": function (data) {
                if (!data) return false;
                let cellvalue = (data.opControlManufacturing == 'T' || data.opControlManufacturing == true) ? true : false;
                return cellvalue;
            },
            "cssClass": function (data) {
                if (!data) return '';
                if (data.launchExternalType == 'P') {
                    return 'readonly';
                } else {
                    return '';
                }
            },
        },
        {
            "alignment":          'center',
            "dataField":          'opControlOsp',
            "caption":            lang.OSP,
            "dataType":           'boolean',
            "calculateCellValue": function (data) {
                if (!data) return false;
                let cellvalue = (data.opControlOsp == 'T' || data.opControlOsp == true) ? true : false;
                return cellvalue;
            },
            "cssClass": function (data) {
                if (!data) return '';
                if (data.launchExternalType == 'P') {
                    return 'readonly';
                } else {
                    return '';
                }
            },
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
            "alignment":          'center',
            "dataField":          'reworkStep',
            "caption":            lang.REWORK_STEP,
            "dataType":           'boolean',
            "calculateCellValue": function (data) {
                if (!data) return false;
                let cellvalue = (data.reworkStep == 'T' || data.reworkStep == true) ? true : false;
                return cellvalue;
            },
        },
        {
            "alignment": 'center',
            "dataField": 'reworkType',
            "caption":   lang.REWORK_TYPE
        },
        {
            "alignment": 'center',
            "dataField": 'operationHours',
            "caption":   lang.OPERATION_HOURS
        },
        {
            "alignment": 'center',
            "dataField": 'altOperation',
            "caption":   lang.ALTERNATE_OPERATION,
        },
        {
            "alignment": 'center',
            "dataField": 'priorityOverrideType',
            "caption":   lang.PRIORITY_OVERRIDE_TYPE
        },
        {
            "alignment":    'center',
            "dataField":    'opcodeRevision',
            "caption":      lang.OPERATION_CODE_REVISION,
            "allowEditing": false,
            "cssClass":     'readonly'
        },
        {
            "alignment":          'center',
            "dataField":          'fromHost',
            "caption":            lang.FROM_HOST,
            "dataType":           'boolean',
            "calculateCellValue": function (data) {
                if (!data) return false;
                let cellvalue = (data.fromHost == 'T' || data.fromHost == true) ? true : false;
                return cellvalue;
            },
            "allowEditing": false,
            "cssClass":     'readonly'
        },
        {
            "alignment":    'center',
            "dataField":    'hostMrpType',
            "caption":      lang.HOST_MRP_TYPE,
            "allowEditing": false,
            "cssClass":     'readonly'
        },
        {
            "alignment":    'center',
            "dataField":    'hostOrganization',
            "caption":      lang.HOST_ORG,
            "allowEditing": false,
            "cssClass":     'readonly'
        },
        {
            "alignment":    'center',
            "dataField":    'hostLastImportDate',
            "caption":      lang.HOST_IMPORT_DATE,
            "allowEditing": false,
            "cssClass":     'readonly'
        },
        {
            "alignment":    'center',
            "dataField":    'routeNumber',
            "caption":      lang.ROUTING_NUMBER,
            "allowEditing": false,
            "cssClass":     'readonly'
        },
        {
            "alignment": 'center',
            "dataField": 'routingSequenceId',
            "caption":   lang.ROUTE_SEQ_ID
        },
        {
            "alignment": 'center',
            "dataField": 'alternateGrp',
            "caption":   lang.ALTERNATE_GROUP,
            "dataType":  'number'
        },
        {
            "alignment":    'center',
            "dataField":    'goperationHistPk',
            "caption":      lang.PRIMARY_KEY_PK,
            "allowEditing": false,
            "dataType":     'number'
        },
        ];
        return columns;
    }

    static factory ( dataService ) {
        return new MdManufacturingPlanRoutingOpStepService( dataService );
    }
}

MdManufacturingPlanRoutingOpStepService.factory.$inject = [ 'dataService' ];
export default MdManufacturingPlanRoutingOpStepService;