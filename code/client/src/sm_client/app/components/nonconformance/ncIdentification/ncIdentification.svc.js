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

    getAssociatedWoGridColumns(lang){
        let columns = [
            {
                alignment: 'center',
                dataField: 'workOrder',
                caption: lang.WORK_ORDER,
                dataType: 'string',
                width: '100',
                allowEditing: false
            },
            {
                alignment: 'center',
                dataField: 'partNumber',
                caption: lang.PART_NUMBER,
                dataType: 'string',
                width: '100',
                allowEditing: false
            },
            {
                alignment: 'center',
                dataField: 'partRevision',
                caption: lang.PART_REVISION,
                dataType: 'string',
                width: '100',
                allowEditing: false
            },
            {
                alignment: 'center',
                dataField: 'orderQty',
                caption: lang.ORDER_QTY,
                dataType: 'number',
                width: '100',
                allowEditing: false
            },
            {
                alignment: 'center',
                dataField: 'project',
                caption: lang.PROJECT,
                dataType: 'string',
                width: '100',
                allowEditing: false
            },
            {
                alignment: 'center',
                dataField: 'planner',
                caption: lang.PLANNER,
                dataType: 'string',
                width: '100',
                allowEditing: false
            },
            {
                alignment: 'center',
                dataField: 'subjobNum',
                caption: lang.SUBJOB_NUM,
                dataType: 'string',
                width: '100',
                allowEditing: false
            },
            {
                alignment: 'center',
                dataField: 'customerId',
                caption: lang.CUSTOMER_ID,
                dataType: 'string',
                width: '100',
                allowEditing: false
            },
            {
                alignment: 'center',
                dataField: 'acctClassCode',
                caption: lang.ACCT_CLASS_CODE,
                dataType: 'string',
                width: '100',
                allowEditing: false
            },
            {
                alignment: 'center',
                dataField: 'workOrderType',
                caption: lang.WORK_ORDER_TYPE,
                dataType: 'string',
                width: '100',
                allowEditing: false
            },
            {
                alignment: 'center',
                dataField: 'woOffset',
                caption: lang.WO_OFFSET,
                dataType: 'number',
                width: '100',
                allowEditing: false
            },
            {
                alignment: 'center',
                dataField: 'woPriority',
                caption: lang.WO_PRIORITY,
                dataType: 'number',
                width: '100',
                allowEditing: false
            },
            {
                alignment: 'center',
                dataField: 'workSupervisor',
                caption: lang.WORK_SUPERVISOR,
                dataType: 'string',
                width: '100',
                allowEditing: false
            },
            {
                alignment: 'center',
                dataField: 'adddate',
                caption: lang.ADDDATE,
                dataType: 'date',
                width: '100',
                allowEditing: false
            },
            {
                alignment: 'center',
                dataField: 'jobdate',
                caption: lang.JOBDATE,
                dataType: 'date',
                width: '100',
                allowEditing: false
            },
            {
                alignment: 'center',
                dataField: 'schCompleteDate',
                caption: lang.SCH_COMPLETE_DATE,
                dataType: 'date',
                width: '100',
                allowEditing: false
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT,
                dataType: 'string',
                width: '100',
                allowEditing: false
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

    static factory(dataService) {
        return new ncIdentificationService(dataService);
    }
}

ncIdentificationService.factory.$inject = ['dataService'];
export default ncIdentificationService;
