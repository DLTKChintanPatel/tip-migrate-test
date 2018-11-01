// LINT_TAG 5530C334F0B2B7032E6EF50225CC1E25B877B90439157D00ACA600B42E16912B
'use strict';
import $log from 'hlog';

class AmAuditTypeQueryService
{
    constructor (dataService) {
        this.dataService = dataService;
    }

    getAuditTypeViewList(params){
        return this.dataService.getAuditTypeViewList(params).then(result => result.data);
    }


    static factory (dataService) {
        return new AmAuditTypeQueryService(dataService);
    }
}

AmAuditTypeQueryService.factory.$inject = ['dataService'];
export default AmAuditTypeQueryService;

			
