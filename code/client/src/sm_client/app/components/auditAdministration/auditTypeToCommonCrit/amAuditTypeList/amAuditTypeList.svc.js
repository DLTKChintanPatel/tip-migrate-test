'use strict';
import $log from 'hlog';

class AmAuditTypeListService
{
    constructor (dataService) {
        this.dataService = dataService;
    }

    

    getAuditTypeListGridColumns() {
        let columns = [
            {
                alignment: 'center',
                dataField: 'auditTypeCode',
                caption: 'Audit Type'
            }, 
            {
                alignment: 'center',
                dataField: 'typeDesc',
                caption: 'Description'
            }, 
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: 'Business Unit'
            }
        ];
        return columns;
    }

    
    getViewableAuditTypeList(){
        return this.dataService.getAuditTypeViewList().then(result => result.data);
    }

    static factory (dataService) {
        return new AmAuditTypeListService(dataService);
    }
}

AmAuditTypeListService.factory.$inject = ['dataService'];
export default AmAuditTypeListService;

			
