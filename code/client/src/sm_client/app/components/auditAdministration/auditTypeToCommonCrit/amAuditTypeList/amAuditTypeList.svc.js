// LINT_TAG A5BAC30F90B57EF68DACD16BA9019D1F9F14D1C5744DDC2DC6A28F803E7AA681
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

			
