// LINT_TAG 40A9784FB70026C528959016A1AFE57983301EA1628A7213765D2C9FB0DD22BE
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

    static factory (dataService) {
        return new AmAuditTypeListService(dataService);
    }
}

AmAuditTypeListService.factory.$inject = ['dataService'];
export default AmAuditTypeListService;

			
