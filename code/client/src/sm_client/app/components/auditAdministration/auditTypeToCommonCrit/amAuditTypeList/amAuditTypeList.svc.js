// LINT_TAG 47259DC03294419316174ACB2B894F4CF533F9DD6472DD13ED6E6D19540F532B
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

			
