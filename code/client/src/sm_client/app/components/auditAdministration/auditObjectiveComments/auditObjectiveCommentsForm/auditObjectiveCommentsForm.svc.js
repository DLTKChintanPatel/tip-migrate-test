// LINT_TAG 9064907C0BADD02D16D333C001F269BF89AF7F970DB213B162F5CAB3F5268AC6
'use strict';
import $log from 'hlog';

class AuditObjectiveCommentsFormService
{
    constructor (dataService) {
        this.dataService = dataService;
    }
    
    getMemoText ( request ) {
    return this.dataService.getMemo( request ).then( result => result.data );
    }

    static factory (dataService) {
        return new AuditObjectiveCommentsFormService(dataService);
    }
}

AuditObjectiveCommentsFormService.factory.$inject = ['dataService'];

export default AuditObjectiveCommentsFormService;
