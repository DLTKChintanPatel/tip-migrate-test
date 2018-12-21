// LINT_TAG 6869FC8704CED04553AF7711198FE5187ADEF45B7B4443CC7A5FBE83BEF62515
'use strict';
import $log from 'hlog';

class AmAuditTypeListService
{
    constructor (dataService) {
        this.dataService = dataService;
    }

    getAuditTypeListGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'auditTypeCode',
                caption: lang.AUDIT_TYPE
            }, 
            {
                alignment: 'center',
                dataField: 'typeDesc',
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
        return new AmAuditTypeListService(dataService);
    }
}

AmAuditTypeListService.factory.$inject = ['dataService'];
export default AmAuditTypeListService;

			
