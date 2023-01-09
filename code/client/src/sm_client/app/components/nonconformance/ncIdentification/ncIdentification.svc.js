// LINT_TAG EEE0647EDEA3C8BF697D2D45E3BFDA53C4AB04D6E908CA84BD16ACEE9D371CC2
'use strict';

class ncIdentificationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    saveNcIdentification ( request ) {
        return this.dataService.saveNcIdentification( request ).then( result => result.data );
    }

    holdOrRelNc ( request ) {
        return this.dataService.holdOrRelNc( request ).then( result => result.data );
    }

    reassignNc ( request ) {
        return this.dataService.reassignNc( request ).then( result => result.data );
    }

    getNcRecord ( request ) {
        return this.dataService.getNcRecord( request ).then( result => result.data );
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

    getGSerialAssignRecordsForWos ( params ) {
        return this.dataService.getGSerialAssignRecordsForWos( params ).then( result => result.data );
    }

    getNcTypeList ( modLinkFrom, typeSrClass ) {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            "businessUnit": userData.businessUnit,
            "modLinkFrom":  modLinkFrom,
            "typeSrClass":  typeSrClass ? typeSrClass : "",
        };
        return this.dataService.getNcTypeList( request ).then( result => result.data );
    }

    saveNcDisposition(request) {
        return this.dataService.saveNcDisposition(request).then(result => result.data);
    }

    getAssociatedReceiversGridColumns ( lang, $scope, $compile ) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'receiverNum',
                "caption":   lang.RECEIVER_NUM,
            },
            {
                "alignment": 'center',
                "dataField": 'poNumber',
                "caption":   lang.PO_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'releaseNum',
                "caption":   lang.RELEASE_NUM,
            },
            {
                "alignment": 'center',
                "dataField": 'lineNumber',
                "caption":   lang.LINE_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'wdsProject',
                "caption":   lang.PROJECT,
            },
            {
                "alignment": 'center',
                "dataField": 'supplier',
                "caption":   lang.SUPPLIER,
            },
            {
                "alignment": 'center',
                "dataField": 'inspBy',
                "caption":   lang.INSPECTED_BY,
            },
            {
                "alignment": 'center',
                "dataField": 'dateRec',
                "dataType":  'date',
                "caption":   lang.DATE_RECEIVED,
            },
            {
                "alignment": 'center',
                "dataField": 'dateInsp',
                "dataType":  'date',
                "caption":   lang.DATE_INSPECTED,
            },
            {
                "alignment": 'center',
                "dataField": 'dueDate',
                "dataType":  'date',
                "caption":   lang.DUE_DATE,
            },
            {
                "alignment": 'center',
                "dataField": 'dateCompleted',
                "dataType":  'date',
                "caption":   lang.DATE_COMPLETED,
            },
            {
                "alignment": 'center',
                "dataField": 'lotQty',
                "caption":   lang.LOT_QUANTITY,
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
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
                "caption":      lang.SERIAL_NUMBER,
                "visible":      isTraceBySerial,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'lotCode',
                "caption":      lang.LOT_CODE,
                //"validationRules": [ { "type": "required", "message": lang.LOT_CODE_NOT_EMPTY } ],
                "allowEditing": true
            },
            {
                "alignment":    'center',
                "dataField":    'heatCode',
                "caption":      lang.HEAT_CODE,
                //"validationRules": [ { "type": "required", "message": lang.HEAT_CODE_NOT_EMPTY } ],
                "allowEditing": true
            },
            {
                "alignment":    'center',
                "dataField":    'dateCode',
                "caption":      lang.DATE_CODE,
                //"validationRules": [ { "type": "required", "message": lang.DATE_CODE_NOT_EMPTY } ],
                "allowEditing": true
            },
            {
                "alignment":       'center',
                "dataField":       'quantity',
                "caption":         lang.QUANTITY,
                "validationRules": [ { "type": "required", "message": lang.QUANTITY_NOT_EMPTY } ],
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
                "caption":   lang.NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'vName',
                "caption":   lang.NAME,
            },
            {
                "alignment": 'center',
                "dataField": 'subtierType',
                "caption":   lang.SM_SUPPLIER_TYPE,
            },
            {
                "alignment": 'center',
                "dataField": 'vStatus',
                "caption":   lang.MRP_STATUS,
            },
            {
                "alignment": 'center',
                "dataField": 'parentVNumber',
                "caption":   lang.PARENT_SUPPLIER_ID,
            },
            {
                "alignment": 'center',
                "dataField": 'toolMfgOnly',
                "caption":   lang.SUPPLIER_LIMITED_TO_TOOL_MANUFACTURING_ONLY,
            },
            {
                "alignment": 'center',
                "dataField": 'issuingAgencyCode',
                "caption":   lang.ISSUING_AGENCY_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'enterprizeIdentifier',
                "caption":   lang.ENTERPRISE_IDENTIFIER,
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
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
                "caption":   lang.QUANTITY,
                "width":     80
            },
            {
                "alignment": 'center',
                "dataField": 'serialNumber',
                "caption":   lang.SERIAL_NUMBER,
                "width":     110
            },
            {
                "alignment": 'center',
                "dataField": 'lotCode',
                "caption":   lang.LOT_CODE,
                "width":     110
            },
            {
                "alignment": 'center',
                "dataField": 'heatCode',
                "caption":   lang.HEAT_CODE,
                "width":     110
            },
            {
                "alignment": 'center',
                "dataField": 'dateCode',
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

    getSelectNcLetterGridColumns ( lang ) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'ncLetter',
                "caption":   lang.NC_LETTER,
                "width":     80
            },
            {
                "alignment": 'center',
                "dataField": 'lineQty',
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

    getNcMutipleReceivers ( params ) {
        return this.dataService.getNcMutipleReceivers( params ).then( result => result.data );
    }

    saveNcMutipleReceivers ( params ) {
        return this.dataService.saveNcMutipleReceivers( params ).then( result => result.data );
    }

    getReceiverTracebility ( params ) {
        return this.dataService.getReceiverTracebility( params ).then( result => result.data );
    }

    autoAllocateReceiverTracebility ( params ) {
        return this.dataService.autoAllocateReceiverTracebility( params ).then( result => result.data );
    }

    saveReceiverTracebilityToNcSerialMasterAndNcSerialCreate ( params ) {
        return this.dataService.saveReceiverTracebilityToNcSerialMasterAndNcSerialCreate( params ).then( result => result.data );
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

    getSavedCustomElementDataForNc ( request ) {
        return this.dataService.getSavedCustomElementDataForNc( request ).then( result => result.data );
    }

    saveCustomElementDataForNc ( request ) {
        return this.dataService.saveCustomElementDataForNc( request ).then( result => result.data );
    }

    getNcSerialList(params) {
        return this.dataService.getNcSerialList( params ).then( result => result.data );
    }

    getNcSerialListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'ncnumber',
                "dataType":  'string',
                "sortOrder": 'asc',
                "caption":   lang.NC_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'ncPn',
                "dataType":  'string',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'ncStatus',
                "dataType":  'string',
                "caption":   lang.STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'sn',
                "dataType":  'string',
                "caption":   lang.SERIAL_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'ncDateCreat',
                "dataType":  "datetime",
                "format":    "MM/dd/yyyy hh:mm:ss a",
                "caption":   lang.DATE_CREATED
            }

        ];
        return columns;
    }

    static factory ( dataService ) {
        return new ncIdentificationService( dataService );
    }
}

ncIdentificationService.factory.$inject = [ 'dataService' ];
export default ncIdentificationService;
