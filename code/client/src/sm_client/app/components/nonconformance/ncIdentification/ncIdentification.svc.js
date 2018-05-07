'use strict';
import $log from 'hlog';

class ncIdentificationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    saveNcIdentification(request) {
        return this.dataService.saveNcIdentification(request).then(result => result.data);
    }

    reassignNc(request){
        return this.dataService.reassignNc(request).then(result => result.data);
    }

    getNcRecord(request) {
        return this.dataService.getNcRecord(request).then(result => result.data);
    }

    validatePO(params) {
        return this.dataService.validatePO(params).then(result => result.data);
    }

    getTraceBySerialGridColumns(lang){
        let columns = [
            {
                alignment: 'center',
                dataField: 'serialNumber',
                caption: lang.SERIAL_NUMBER,
                allowEditing: false
            }
        ];
        return columns;
    }

    getTraceByLotGridColumns(lang,isTraceBySerial){
        let columns = [
          
            {
                alignment: 'center',
                dataField: 'serialNumber',
                caption: lang.SERIAL_NUMBER,
                visible: isTraceBySerial,
                allowEditing: false
            },
            {
                alignment: 'center',
                dataField: 'lotCode',
                caption: lang.LOT_CODE,
                allowEditing: true
            },
            {
                alignment: 'center',
                dataField: 'heatCode',
                caption: lang.HEAT_CODE,
                allowEditing: true
            },
            {
                alignment: 'center',
                dataField: 'dateCode',
                caption: lang.DATE_CODE,
                allowEditing: true
            },
            {            
                alignment: 'center',
                dataField: 'quantity',
                caption: lang.QUANTITY,
                validationRules: [{ type: "required", message: 'Quantity can not be empty'  }],
                dataType: 'number',
                allowEditing: !isTraceBySerial
            }, 
        ];
        return columns;
    }

    getSupplierListGridColumns(lang){
        let columns = [
            {
                alignment: 'center',
                dataField: 'supplierNumber',
                caption: lang.NUMBER,
            },
            {
                alignment: 'center',
                dataField: 'vName',
                caption: lang.NAME,
            },
            {
                alignment: 'center',
                dataField: 'subtierType',
                caption: lang.SM_SUPPLIER_TYPE,
            },
            {
                alignment: 'center',
                dataField: 'vStatus',
                caption: lang.MRP_STATUS,
            },
            {
                alignment: 'center',
                dataField: 'parentVNumber',
                caption: lang.PARENT_SUPPLIER_ID,
            },
            {
                alignment: 'center',
                dataField: 'toolMfgOnly',
                caption: lang.SUPPLIER_LIMITED_TO_TOOL_MANUFACTURING_ONLY,
            },
            {
                alignment: 'center',
                dataField: 'issuingAgencyCode',
                caption: lang.ISSUING_AGENCY_CODE,
            },
            {
                alignment: 'center',
                dataField: 'enterprizeIdentifier',
                caption: lang.ENTERPRISE_IDENTIFIER,
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT,
            },
        ]

        return columns;
    }

    // getAssigneeListGridColumns(lang){
    //     let columns = [
    //         {
    //             alignment: 'center',
    //             dataField: 'departmentCode',
    //             caption: lang.DEPARTMENT_CODE,
    //         },
    //         {
    //             alignment: 'center',
    //             dataField: 'departmentName',
    //             caption: lang.DEPARTMENT_NAME,
    //         },
    //         {
    //             alignment: 'center',
    //             dataField: 'departmentNumber',
    //             caption: lang.DEPARTMENT_NUMBER,
    //         },
    //         {
    //             alignment: 'center',
    //             dataField: 'modelNumber',
    //             caption: lang.MODEL_NUMBER,
    //         },
    //         {
    //             alignment: 'center',
    //             dataField: 'commodityCode',
    //             caption: lang.COMMODITY_CODE,
    //         },
    //         {
    //             alignment: 'center',
    //             dataField: 'loginId',
    //             caption: lang.LOGIN_ID,
    //         },
    //         {
    //             alignment: 'center',
    //             dataField: 'forceLoginIdUse',
    //             caption: lang.FORCE_LOGINID_USE,
    //         },
    //         {
    //             alignment: 'center',
    //             dataField: 'apprGrp',
    //             caption: lang.APPR_GRP,
    //         },
    //         {
    //             alignment: 'center',
    //             dataField: 'groupName',
    //             caption: lang.GRP_NAME,
    //         },
    //         {
    //             alignment: 'center',
    //             dataField: 'description',
    //             caption: lang.DESCRIPTION,
    //         },
    //         {
    //             alignment: 'center',
    //             dataField: 'ncEscalationEmailUser',
    //             caption: lang.NC_ESCALATION_EMAIL_USER,
    //         },
    //         {
    //             alignment: 'center',
    //             dataField: 'firstName',
    //             caption: lang.FIRST_NAME,
    //         },
    //         {
    //             alignment: 'center',
    //             dataField: 'lastName',
    //             caption: lang.LAST_NAME,
    //         },

    //         {
    //             alignment: 'center',
    //             dataField: 'telephone',
    //             caption: lang.TELEPHONE_NUMBER,
    //         },
    //         {
    //             alignment: 'center',
    //             dataField: 'email',
    //             caption: lang.EMAIL,
    //         },
    //         {
    //             alignment: 'center',
    //             dataField: 'titleOccupation',
    //             caption: lang.TITLE_OCCUPATION,
    //         },
    //         {
    //             alignment: 'center',
    //             dataField: 'businessUnit',
    //             caption: lang.BUSINESS_UNIT,
    //         },
    //     ]

    //     return columns;
          
    // }

    getAssociatedReceiversGridColumns(lang){
        let columns = [
            {
                alignment: 'center',
                dataField: 'receiverNum',
                caption: lang.RECEIVER_NUM,
            },
            {
                alignment: 'center',
                dataField: 'poNumber',
                caption: lang.PO_NUMBER,
            },
            {
                alignment: 'center',
                dataField: 'releaseNum',
                caption: lang.RELEASE_NUM,
            },
            {
                alignment: 'center',
                dataField: 'lineNumber',
                caption: lang.LINE_NUMBER,
            },
            {
                alignment: 'center',
                dataField: 'partNumber',
                caption: lang.PART_NUMBER,
            },
            {
                alignment: 'center',
                dataField: 'wdsProject',
                caption: lang.PROJECT,
            },
            {
                alignment: 'center',
                dataField: 'supplier',
                caption: lang.SUPPLIER,
            },
            {
                alignment: 'center',
                dataField: 'inspBy',
                caption: lang.INSPECTED_BY,
            },
            {
                alignment: 'center',
                dataField: 'dateRec',
                caption: lang.DATE_RECEIVED,
            },
            {
                alignment: 'center',
                dataField: 'dateInsp',
                caption: lang.DATE_INSPECTED,
            },
            {
                alignment: 'center',
                dataField: 'dueDate',
                caption: lang.DUE_DATE,
            },
            {
                alignment: 'center',
                dataField: 'dateCompleted',
                caption: lang.DATE_COMPLETED,
            },
            {
                alignment: 'center',
                dataField: 'lotQty',
                caption: lang.LOT_QUANTITY,
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT,
            },
        ];
        return columns;
    }

    getTraceGridColumns(lang){
        let columns = [
            {
                alignment: 'center',
                dataField: 'quantity',
                caption: lang.QUANTITY,
                width: 80
            },
            {
                alignment: 'center',
                dataField: 'serialNumber',
                caption: lang.SERIAL_NUMBER,
                width: 110
            },
            {
                alignment: 'center',
                dataField: 'lotCode',
                caption: lang.LOT_CODE,
                width: 110
            },
            {
                alignment: 'center',
                dataField: 'heatCode',
                caption: lang.HEAT_CODE,
                width: 110
            },
            {
                alignment: 'center',
                dataField: 'dateCode',
                caption: lang.DATE_CODE,
                width: 110
            }

        ];
        return columns;
    }

    getAssignGridColumns(lang){
        let columns = [
            {
                alignment: 'center',
                dataField: 'quantity',
                caption: lang.QUANTITY,
                width: 80
            },
            {
                alignment: 'center',
                dataField: 'serialNumber',
                caption: lang.SERIAL_NUMBER,
                width: 110
            },
            {
                alignment: 'center',
                dataField: 'lotCode',
                caption: lang.LOT_CODE,
                width: 110
            },
            {
                alignment: 'center',
                dataField: 'heatCode',
                caption: lang.HEAT_CODE,
                width: 110
            },
            {
                alignment: 'center',
                dataField: 'traceCode',
                caption: lang.TRACE_CODE,
                width: 110
            },
            {
                alignment: 'center',
                dataField: 'dateCode',
                caption: lang.DATE_CODE,
                width: 110
            }
        ];
        return columns;
    }

    getSelectNcLetterGridColumns(lang){
        let columns = [
            {
                alignment: 'center',
                dataField: 'ncLetter',
                caption: lang.NC_LETTER,
                width: 80
            },
            {
                alignment: 'center',
                dataField: 'lineQty',
                caption: lang.QUANTITY,
                width: 110
            },
        ];
        return columns;
    }

    findAssignee(params){
        return this.dataService.findAssigneeList(params).then(result => result.data);
    }

    getSupplierList(params){
        return this.dataService.getSupplierList(params).then(result => result.data);
    }

    validateSupplier(params){
        return this.dataService.getSupplierName(params).then(result => result.data);
    }

    getNcMutipleReceivers(params){
        return this.dataService.getNcMutipleReceivers(params).then(result => result.data);
    }

    saveNcMutipleReceivers(params){
        return this.dataService.saveNcMutipleReceivers(params).then(result => result.data);
    }

    getReceiverTracebility(params){
        return this.dataService.getReceiverTracebility(params).then(result => result.data);
    }

    autoAllocateReceiverTracebility(params){
        return this.dataService.autoAllocateReceiverTracebility(params).then(result => result.data);
    }

    saveReceiverTracebilityToNcSerialMasterAndNcSerialCreate(params){
        return this.dataService.saveReceiverTracebilityToNcSerialMasterAndNcSerialCreate(params).then(result => result.data);
    }

    static factory(dataService) {
        return new ncIdentificationService(dataService);
    }
}

ncIdentificationService.factory.$inject = ['dataService'];
export default ncIdentificationService;
