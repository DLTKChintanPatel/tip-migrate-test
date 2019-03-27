// LINT_TAG 130B5E5314ECD8A805F7CB9F2C5B63246C8EF1630B269B5701B8BB90F83D0DF3
'use strict';

class serialNumAssignmentsFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getMemoText(request) {
        return this.dataService.getMemo(request).then(result => result.data);
    }

    getGSerialAssignHistList(request) {
        return this.dataService.getGSerialAssignHistList(request).then(result => result.data);
    }

    getHistoryListGridColumns(lang){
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
        return new serialNumAssignmentsFormViewService( dataService );
    }
}

serialNumAssignmentsFormViewService.factory.$inject = [ 'dataService' ];
export default serialNumAssignmentsFormViewService;
