// LINT_TAG 70D4976D3829175213C96B7A84FACE652AAA2088DF4449E7FFFD7AC325A84349
'use strict';

class chIdentificationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    saveChIdentification ( request ) {
        return this.dataService.saveChIdentification( request ).then( result => result.data );
    }

    getCustomerData ( request ) {
        return this.dataService.getCustomerData( request ).then( result => result.data );
    }

    reassignCh ( request ) {
        return this.dataService.reassignCh( request ).then( result => result.data );
    }

    getChRecord ( request ) {
        return this.dataService.getChRecord( request ).then( result => result.data );
    }

    validatePO ( params ) {
        return this.dataService.validatePO( params ).then( result => result.data );
    }

    getPartDetail ( params ) {
        return this.dataService.getPartDetail( params ).then( result => result.data );
    }

    getWorkOrder ( params ) {
        return this.dataService.getWorkOrder( params ).then( result => result.data );
    }

    getItemMasterList ( params ) {
        return this.dataService.getItemMasterList( params ).then( result => result.data );
    }

    getItemMaster(params) {
        return this.dataService.getItemMaster(params).then(result => result.data);
    }

    getWoSerialNumbers ( params ) {
        return this.dataService.getWoSerialNumbers( params ).then( result => result.data );
    }

    getAssociatedReceiversGridColumns ( lang, $scope, $compile ) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'receiverNum',
                "dataType":  'string',
                "caption":   lang.RECEIVER_NUM,
            },
            {
                "alignment": 'center',
                "dataField": 'poNumber',
                "dataType":  'string',
                "caption":   lang.PO_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'releaseNum',
                "dataType":  'number',
                "caption":   lang.RELEASE_NUM,
            },
            {
                "alignment": 'center',
                "dataField": 'lineNumber',
                "dataType":  'number',
                "caption":   lang.LINE_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "dataType":  'string',
                "caption":   lang.PART_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'wdsProject',
                "dataType":  'string',
                "caption":   lang.PROJECT,
            },
            {
                "alignment": 'center',
                "dataField": 'supplier',
                "dataType":  'string',
                "caption":   lang.SUPPLIER,
            },
            {
                "alignment": 'center',
                "dataField": 'inspBy',
                "dataType":  'string',
                "caption":   lang.INSPECTED_BY,
            },
            {
                "alignment": 'center',
                "dataField": 'dateRec',
                "dataType":  'string',
                "caption":   lang.DATE_RECEIVED,
            },
            {
                "alignment": 'center',
                "dataField": 'dateInsp',
                "dataType":  'string',
                "caption":   lang.DATE_INSPECTED,
            },
            {
                "alignment": 'center',
                "dataField": 'dueDate',
                "dataType":  'string',
                "caption":   lang.DUE_DATE,
            },
            {
                "alignment": 'center',
                "dataField": 'dateCompleted',
                "dataType":  'string',
                "caption":   lang.DATE_COMPLETED,
            },
            {
                "alignment": 'center',
                "dataField": 'lotQty',
                "dataType":  'number',
                "caption":   lang.LOT_QUANTITY,
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "dataType":  'string',
                "caption":   lang.BUSINESS_UNIT,
            },
        ];
        return columns;
    }

    getAssociatedWoGridColumns ( lang, $scope, $compile ) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'workOrder',
                "caption":      lang.WORK_ORDER,
                "dataType":     'string',
                "width":        '100',
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'partNumber',
                "caption":      lang.PART_NUMBER,
                "dataType":     'string',
                "width":        '100',
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'partRevision',
                "caption":      lang.PART_REVISION,
                "dataType":     'string',
                "width":        '100',
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'orderQty',
                "caption":      lang.ORDER_QTY,
                "dataType":     'number',
                "width":        '100',
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'project',
                "caption":      lang.PROJECT,
                "dataType":     'string',
                "width":        '100',
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'planner',
                "caption":      lang.PLANNER,
                "dataType":     'string',
                "width":        '100',
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'subjobNum',
                "caption":      lang.SUBJOB_NUM,
                "dataType":     'string',
                "width":        '100',
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'customerId',
                "caption":      lang.CUSTOMER_ID,
                "dataType":     'string',
                "width":        '100',
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'acctClassCode',
                "caption":      lang.ACCT_CLASS_CODE,
                "dataType":     'string',
                "width":        '100',
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'workOrderType',
                "caption":      lang.WORK_ORDER_TYPE,
                "dataType":     'string',
                "width":        '100',
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'woOffset',
                "caption":      lang.WO_OFFSET,
                "dataType":     'number',
                "width":        '100',
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'woPriority',
                "caption":      lang.WO_PRIORITY,
                "dataType":     'number',
                "width":        '100',
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'workSupervisor',
                "caption":      lang.WORK_SUPERVISOR,
                "dataType":     'string',
                "width":        '100',
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'adddate',
                "caption":      lang.ADDDATE,
                "dataType":     'date',
                "width":        '100',
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'jobdate',
                "caption":      lang.JOBDATE,
                "dataType":     'date',
                "width":        '100',
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'schCompleteDate',
                "caption":      lang.SCH_COMPLETE_DATE,
                "dataType":     'date',
                "width":        '100',
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang.BUSINESS_UNIT,
                "dataType":     'string',
                "width":        '100',
                "allowEditing": false
            },
        ];
        return columns;
    }

    getTraceBySerialGridColumns ( lang ) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'serialNumber',
                // "dataType":     'string',
                "caption":      lang.SERIAL_NUMBER,
                "allowEditing": false
            }
        ];
        return columns;
    }

    getTraceByLotGridColumns ( lang, isTraceBySerial ) {
        let columns = [

            {
                "alignment":    'center',
                "dataField":    'serialNumber',
                "dataType":     'string',
                "caption":      lang.SERIAL_NUMBER,
                "visible":      isTraceBySerial,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'lotCode',
                "dataType":     'string',
                "caption":      lang.LOT_CODE,
                "allowEditing": true
            },
            {
                "alignment":    'center',
                "dataField":    'heatCode',
                "dataType":     'string',
                "caption":      lang.HEAT_CODE,
                "allowEditing": true
            },
            {
                "alignment":    'center',
                "dataField":    'dateCode',
                "dataType":     'string',
                "caption":      lang.DATE_CODE,
                "allowEditing": true
            },
            {
                "alignment":       'center',
                "dataField":       'quantity',
                "caption":         lang.QUANTITY,
                "validationRules": [ { "type": "required", "message": 'Quantity can not be empty' } ],
                "dataType":        'number',
                "allowEditing":    !isTraceBySerial
            },
        ];
        return columns;
    }

    getSupplierListGridColumns ( lang ) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'supplierNumber',
                "dataType":  'string',
                "caption":   lang.NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'vName',
                "dataType":  'string',
                "caption":   lang.NAME,
            },
            {
                "alignment": 'center',
                "dataField": 'subtierType',
                "dataType":  'string',
                "caption":   lang.SM_SUPPLIER_TYPE,
            },
            {
                "alignment": 'center',
                "dataField": 'vStatus',
                "dataType":  'string',
                "caption":   lang.MRP_STATUS,
            },
            {
                "alignment": 'center',
                "dataField": 'parentVNumber',
                "dataType":  'string',
                "caption":   lang.PARENT_SUPPLIER_ID,
            },
            {
                "alignment": 'center',
                "dataField": 'toolMfgOnly',
                "dataType":  'string',
                "caption":   lang.SUPPLIER_LIMITED_TO_TOOL_MANUFACTURING_ONLY,
            },
            {
                "alignment": 'center',
                "dataField": 'issuingAgencyCode',
                "dataType":  'string',
                "caption":   lang.ISSUING_AGENCY_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'enterprizeIdentifier',
                "dataType":  'string',
                "caption":   lang.ENTERPRISE_IDENTIFIER,
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "dataType":  'string',
                "caption":   lang.BUSINESS_UNIT,
            },
        ];

        return columns;
    }

    getTraceGridColumnsRI ( lang ) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'quantity',
                "dataType":  'number',
                "caption":   lang.QUANTITY,
                "width":     80
            },
            {
                "alignment": 'center',
                "dataField": 'serialNumber',
                "dataType":  'string',
                "caption":   lang.SERIAL_NUMBER,
                "width":     110
            },
            {
                "alignment": 'center',
                "dataField": 'lotCode',
                "dataType":  'string',
                "caption":   lang.LOT_CODE,
                "width":     110
            },
            {
                "alignment": 'center',
                "dataField": 'heatCode',
                "dataType":  'string',
                "caption":   lang.HEAT_CODE,
                "width":     110
            },
            {
                "alignment": 'center',
                "dataField": 'dateCode',
                "dataType":  'string',
                "caption":   lang.DATE_CODE,
                "width":     110
            }

        ];
        return columns;
    }

    getTraceGridColumnsWO ( lang ) {
        let columns = [
            // {
            //     alignment: 'center',
            //     dataField: 'quantity',
            //     caption: lang.QUANTITY,
            //     width: 80
            // },
            {
                "alignment": 'center',
                "dataField": 'serialnum',
                "dataType":  'string',
                "caption":   lang.SERIAL_NUMBER,
                "width":     110
            },
            // {
            //     alignment: 'center',
            //     dataField: 'lotCode',
            //     caption: lang.LOT_CODE,
            //     width: 110
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'heatCode',
            //     caption: lang.HEAT_CODE,
            //     width: 110
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'dateCode',
            //     caption: lang.DATE_CODE,
            //     width: 110
            // }

        ];
        return columns;
    }

    // getAssignGridColumnsWO(lang){
    //     let columns = [
    //         {
    //             alignment: 'center',
    //             dataField: 'quantity',
    //             caption: lang.QUANTITY,
    //             width: 80
    //         },
    //         {
    //             alignment: 'center',
    //             dataField: 'serialNumber',
    //             caption: lang.SERIAL_NUMBER,
    //             width: 110
    //         },
    //         {
    //             alignment: 'center',
    //             dataField: 'lotCode',
    //             caption: lang.LOT_CODE,
    //             width: 110
    //         },
    //         {
    //             alignment: 'center',
    //             dataField: 'heatCode',
    //             caption: lang.HEAT_CODE,
    //             width: 110
    //         },
    //         {
    //             alignment: 'center',
    //             dataField: 'traceCode',
    //             caption: lang.TRACE_CODE,
    //             width: 110
    //         },
    //         {
    //             alignment: 'center',
    //             dataField: 'dateCode',
    //             caption: lang.DATE_CODE,
    //             width: 110
    //         }
    //     ];
    //     return columns;
    // }

    getSelectChLetterGridColumns ( lang ) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'chLetter',
                "dataType":  'string',
                "caption":   lang.CH_LETTER,
                "width":     80
            },
            {
                "alignment": 'center',
                "dataField": 'lineQty',
                "dataType":  'number',
                "caption":   lang.QUANTITY,
                "width":     110
            },
        ];
        return columns;
    }

    findAssignee ( params ) {
        return this.dataService.findAssigneeList( params ).then( result => result.data );
    }

    getSupplierList ( params ) {
        return this.dataService.getSupplierList( params ).then( result => result.data );
    }

    validateSupplier ( params ) {
        return this.dataService.getSupplierName( params ).then( result => result.data );
    }

    getChMutipleReceivers ( params ) {
        return this.dataService.getChMutipleReceivers( params ).then( result => result.data );
    }

    saveChMutipleReceivers ( params ) {
        return this.dataService.saveChMutipleReceivers( params ).then( result => result.data );
    }

    getReceiverTracebility ( params ) {
        return this.dataService.getReceiverTracebility( params ).then( result => result.data );
    }

    autoAllocateReceiverTracebility ( params ) {
        return this.dataService.autoAllocateReceiverTracebility( params ).then( result => result.data );
    }

    saveReceiverTracebilityToChSerialMasterAndChSerialCreate ( params ) {
        return this.dataService.saveReceiverTracebilityToChSerialMasterAndChSerialCreate( params ).then( result => result.data );
    }

    updateAssociatedWorkOrders ( params ) {
        return this.dataService.updateAssociatedWorkOrders( params ).then( result => result.data );
    }

    getAllCustomElements ( params ) {
        return this.dataService.getAllCustomElements( params ).then( result => result.data );
    }

    updateRecordsToElementsRelation ( params ) {
        return this.dataService.updateRecordsToElementsRelation( params ).then( result => result.data );
    }

    getSavedCustomElementDataForCh ( request ) {
        return this.dataService.getSavedCustomElementDataForCh( request ).then( result => result.data );
    }

    saveCustomElementDataForCh ( request ) {
        return this.dataService.saveCustomElementDataForCh( request ).then( result => result.data );
    }

    static factory ( dataService ) {
        return new chIdentificationService( dataService );
    }
}

chIdentificationService.factory.$inject = [ 'dataService' ];
export default chIdentificationService;
