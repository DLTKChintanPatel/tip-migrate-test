// LINT_TAG FBB4552CB4D6561F95A6228758CA5A3289D5B59AEDCC0E3DA8DC69FA8296C214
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

    saveObjComment(request) {
        return this.dataService.saveAmObjectiveComment(request).then(result => result.data);
    }

    static factory (dataService) {
        return new AuditObjectiveCommentsFormService(dataService);
    }
}

AuditObjectiveCommentsFormService.factory.$inject = ['dataService'];

export default AuditObjectiveCommentsFormService;
