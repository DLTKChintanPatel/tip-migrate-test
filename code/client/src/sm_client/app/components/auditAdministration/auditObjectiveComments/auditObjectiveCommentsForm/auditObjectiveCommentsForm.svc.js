// LINT_TAG 978CC3BB49A68FA48B7992AC3397752F0F60B8CB674A4EDB407FF949402A410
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
