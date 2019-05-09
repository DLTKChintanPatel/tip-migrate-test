// LINT_TAG C3B2F0C73DD1BE99008909B70C8C6401E9A4403BA7B2DF3A6BD70EE6B5F41174
'use strict';

class workOrderStepRelationService {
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
                "caption":   lang.SUB_STEP_ORDER
            },
            {
                "alignment": 'center',  //can edit
                "dataField": 'operationCode',
                "caption":   lang.OPERATION_CODE,
                "cssClass":  'uppercase'
            },
            {
                "alignment":    'center',
                "dataField":    'operationDesc',
                "caption":      lang.DESCRIPTION,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment": 'center',  //can edit
                "dataField": 'operationStatus',
                "caption":   lang.OPERATION_STATUS
            },
            {
                "alignment": 'center',  //can edit
                "dataField": 'launchExternalType',
                "caption":   lang.OPERATION_METHOD
            },
            {
                "alignment":    'center',
                "dataField":    'qtyAccepted',
                "allowEditing": false,
                "caption":      lang.ACCEPTED_QTY,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'qtyScrap',
                "allowEditing": false,
                "caption":      lang.SCRAPPED_QTY,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'qtyNcr',
                "allowEditing": false,
                "caption":      lang.NCR_QTY,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'qtyMfg',
                "allowEditing": false,
                "caption":      lang.MFG_COMPLETION_QTY,
                "cssClass":     'readonly'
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
                "alignment": 'center',   //can edit
                "dataField": 'opControlOsp',
                "caption":   lang.OSP
                // dataType: 'boolean',
            },
            {
                "alignment": 'center',  //can edit
                "dataField": 'deptCode',
                "caption":   lang.DEPARTMENT_CODE
            },
            {
                "alignment": 'center',  //can edit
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
                "alignment": 'center',  //can edit
                "dataField": 'reworkType',
                "caption":   lang.REWORK_TYPE
            },
            {
                "alignment": 'center',  //can edit
                "dataField": 'operationHours',
                "caption":   lang.OPERATION_HOURS
            },
            {
                "alignment": 'center',  //can edit
                "dataField": 'altOperation',
                "caption":   lang.ALTERNATE_OPERATION
            },
            {
                "alignment": 'center',  //can edit
                "dataField": 'priorityOverrideType',
                "caption":   lang.PRIORITY_OVERRIDE_TYPE
            },
            {
                "alignment":          'center',
                "dataField":          'preventIfPriorInComplete',
                "caption":            lang.PREVENT_PROCESSING_IF_PRIOR_OPERATIONS_ARE_INCOMPLETE,
                "allowEditing":       false,
                "cssClass":           'readonly',
                "dataType":           'boolean',
                "width":              190,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.preventIfPriorInComplete == 'T' || data.preventIfPriorInComplete == true) ? true : false;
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
                "caption":      lang.DATE_REVISED,
                "cssClass":     'readonly'
            },
        ];
        return columns;
    }

    static factory ( dataService ) {
        return new workOrderStepRelationService( dataService );
    }
}

workOrderStepRelationService.factory.$inject = [ 'dataService' ];
export default workOrderStepRelationService;
