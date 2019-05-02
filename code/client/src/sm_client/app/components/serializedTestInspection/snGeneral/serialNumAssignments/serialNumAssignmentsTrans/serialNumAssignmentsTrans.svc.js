// LINT_TAG EF72513701075143E6CC08BB6ECAD67C54131011CE0C7E0BF3C36B8C7B641BC3
'use strict';

class serialNumAssignmentsTransService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getSnTransactionsList(request){
        return this.dataService.getSnTransactionsList(request).then(result => result.data);
    }

    getListGridColumns(lang){
        let columns = [
            {
                alignment: 'center',
                dataField: 'operator',
                caption: lang.OPERATOR
            },
            {
                alignment: 'center',
                dataField: 'operatorName',
                caption: lang.OPERATOR_NAME
            },
            {
                alignment: 'center',
                dataField: 'revision',
                caption: lang.REVISION,
            },
            {
                alignment: 'center',
                dataField: 'serialnum',
                caption: lang.INTERNAL_SERIAL_NUMBER,
            },
            {            
                alignment: 'center',
                dataField: 'assignRevision',
                caption: lang.ASSIGN_REVISION
            },
            {            
                alignment: 'center',
                dataField: 'partNumber',
                caption: lang.PART_NUMBER
            },
            {            
                alignment: 'center',
                dataField: 'modelNumber',
                caption: lang.MODEL_NUMBER
            },
            {            
                alignment: 'center',
                dataField: 'workOrder',
                caption: lang.WORK_ORDER
            },
            {            
                alignment: 'center',
                dataField: 'custSerialNumber',
                caption: lang.CUSTOMER_SERIAL_NUMBER
            },
            {            
                alignment: 'center',
                dataField: 'assetId',
                caption: lang.ASSET_ID
            },
            {            
                alignment: 'center',
                dataField: 'salesOrderNum',
                caption: lang.SALES_ORDER_NUMBER
            },
            {            
                alignment: 'center',
                dataField: 'assetNumber',
                caption: lang.ASSET_NUMBER
            },
            {            
                alignment: 'center',
                dataField: 'project',
                caption: lang.PROJECT
            },
            {            
                alignment: 'center',
                dataField: 'contract',
                caption: lang.CONTRACT
            },
             {            
                alignment: 'center',
                dataField: 'contractLine',
                caption: lang.CONTRACT_LINE
            },
            {            
                alignment: 'center',
                dataField: 'customerNumber',
                caption: lang.CUSTOMER_NUMBER
            },
            {            
                alignment: 'center',
                dataField: 'lastOperation',
                caption: lang.LAST_OPERATION
            },
            {            
                alignment: 'center',
                dataField: 'locateCode',
                caption: lang.LOCATION_CODE
            }

        ];
        return columns;
    }

    static factory ( dataService ) {
        return new serialNumAssignmentsTransService( dataService );
    }
}

serialNumAssignmentsTransService.factory.$inject = [ 'dataService' ];
export default serialNumAssignmentsTransService;
