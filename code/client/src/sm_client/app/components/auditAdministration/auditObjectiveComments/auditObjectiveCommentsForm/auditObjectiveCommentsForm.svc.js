// LINT_TAG D142BA689E5397DAA5F5725F5B238A6139729AEC8D6CAB6CBC3ABD771EA56F2D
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
