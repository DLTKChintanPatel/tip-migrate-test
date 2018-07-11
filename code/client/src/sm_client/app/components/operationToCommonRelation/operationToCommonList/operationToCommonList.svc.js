'use strict';
import $log from 'hlog';

class OperationToCommonListService
{
    constructor (dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang){
        let columns = [
            {            
                alignment: 'center',
                dataField: 'operationCode',
                caption: lang.OPERATION_CODE
            },
            {            
                alignment: 'center',
                dataField: 'operationDesc',
                caption: lang.DESCRIPTION
            },
            {            
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }
    
    static factory (dataService) {
        return new OperationToCommonListService(dataService);
    }
}

OperationToCommonListService.factory.$inject = ['dataService'];
export default OperationToCommonListService;