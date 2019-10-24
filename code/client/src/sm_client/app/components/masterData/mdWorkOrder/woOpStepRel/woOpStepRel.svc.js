// LINT_TAG 8AA55872F76D2092EDF94CBC9BC82DC3B73D9160B7C0A00E6C3740E4BD763621
'use strict';

class woOpStepRelService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getOperationNotes(request) {
        return this.dataService.getOperationNotes(request).then(result => result.data);
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center', //can edit
                "dataField": 'stepOrder',
                "dataType":  'number',
                "caption":   lang.STEP_ORDER
            },
            {
                "alignment": 'center', //can edit
                "dataField": 'stepOrderDesc',
                "caption":   lang.STEP_ORDER_DESCRIPTION
            },
            {
                "alignment": 'center', //can edit
                "dataField": 'stepOrderSub',
                "dataType":  'number',
                "caption":   lang.SUB_STEP_ORDER
            },
            {
                "alignment":     'center', //can edit
                "dataField":     'operationCode',
                "caption":       lang.OPERATION_CODE,
                //"cssClass":  'uppercase'
                "customizeText": (e) => e.value ? e.value.toUpperCase() : null,
            },
            {
                "alignment":    'center',
                "dataField":    'operationDesc',
                "caption":      lang.DESCRIPTION,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment": 'center', //can edit
                "dataField": 'operationStatus',
                "caption":   lang.OPERATION_STATUS
            },
            {
                "alignment": 'center', //can edit
                "dataField": 'launchExternalType',
                "caption":   lang.OPERATION_METHOD
            },
            {
                "alignment": 'center',
                "dataField": 'qtyAccepted',
                "dataType":  'number',
                // "allowEditing": false,
                "caption":   lang.ACCEPTED_QTY,
                // "cssClass":     'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'qtyScrap',
                "dataType":  'number',
                // "allowEditing": false,
                "caption":   lang.SCRAPPED_QTY,
                // "cssClass":     'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'qtyNcr',
                "dataType":  'number',
                // "allowEditing": false,
                "caption":   lang.NCR_QTY,
                // "cssClass":     'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'qtyMfg',
                "dataType":  'number',
                // "allowEditing": false,
                "caption":   lang.MFG_COMPLETION_QTY,
                // "cssClass":     'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'opControlInspection',
                "caption":   lang.INSPECTION,
                "cssClass":  'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'opControlManufacturing',
                "caption":   lang.MANUFACTURING,
                "cssClass":  'readonly'
            },
            {
                "alignment": 'center', //can edit
                "dataField": 'opControlOsp',
                "caption":   lang.OSP
                // dataType: 'boolean',
            },
            {
                "alignment": 'center', //can edit
                "dataField": 'deptCode',
                "caption":   lang.DEPARTMENT_CODE
            },
            {
                "alignment": 'center', //can edit
                "dataField": 'workCenter',
                "caption":   lang.WORK_CENTER
            },
            {
                "alignment": 'center',
                "dataField": 'reworkStep', //can edit
                "caption":   lang.REWORK_STEP
                //dataType: 'boolean',
            },
            {
                "alignment": 'center', //can edit
                "dataField": 'reworkType',
                "caption":   lang.REWORK_TYPE
            },
            {
                "alignment": 'center', //can edit
                "dataField": 'operationHours',
                "caption":   lang.OPERATION_HOURS
            },
            {
                "alignment": 'center', //can edit
                "dataField": 'altOperation',
                "caption":   lang.ALTERNATE_OPERATION
            },
            {
                "alignment": 'center', //can edit
                "dataField": 'priorityOverrideType',
                "caption":   lang.PRIORITY_OVERRIDE_TYPE
            },
            {
                "alignment": 'center', //can edit
                "dataField": 'processCode',
                "caption":   lang.PROCESS_CODE
            },
            {
                "alignment": 'center', //can edit
                "dataField": 'toolNum',
                "caption":   lang.TOOL_NUMBER
            },
            {
                "alignment": 'center', //can edit
                "dataField": 'skillLevel',
                "caption":   lang.SKILL_LEVEL
            },
            {
                "alignment":          'center',
                "dataField":          'preventIfPriorIncomplete',
                "caption":            lang.PREVENT_PROCESSING_IF_PRIOR_OPERATIONS_ARE_INCOMPLETE,
                "allowEditing":       false,
                "cssClass":           'readonly',
                "dataType":           'boolean',
                "width":              190,
                "calculateCellValue": function (data) {
                    let cellvalue = (data != null && data != undefined && (data.preventIfPriorIncomplete == 'T' || data.preventIfPriorIncomplete == true)) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":    'center',
                "dataField":    'opcodeRevision',
                "caption":      lang.OPERATION_CODE_REVISION,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'fromHost',
                "caption":      lang.FROM_HOST,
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
                "dataType":     'date',
                "caption":      lang.HOST_IMPORT_DATE,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            // {
            //     alignment: 'center',
            //     dataField: 'routeNumber',
            //     caption: lang.ROUTING_NUMBER,
            //     allowEditing: false,
            //     cssClass:     'readonly'
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'routingSequenceId',
            //     allowEditing: false,
            //     caption: lang.ROUTE_SEQ_ID,
            //     cssClass:     'readonly'
            // },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "allowEditing": false,
                "caption":      lang.BUSINESS_UNIT,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'whoModifiedStep',
                "allowEditing": false,
                "caption":      lang.REVISED_BY,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'dateModifiedStep',
                "allowEditing": false,
                "dataType":     'date',
                "caption":      lang.DATE_REVISED,
                "cssClass":     'readonly'
            },
        ];
        return columns;
    }

    static factory ( dataService ) {
        return new woOpStepRelService( dataService );
    }
}

woOpStepRelService.factory.$inject = [ 'dataService' ];
export default woOpStepRelService;
