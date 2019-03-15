// LINT_TAG 2CF60365718F85BF844CE9EDE5B9075B3C390A1E12D4675757E468ADE106DAAD
'use strict';
import $log from 'hlog';

class AuditObjectiveCommentsFormService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getMemoText(request) {
        return this.dataService.getMemo(request).then(result => result.data);
    }

    static factory(dataService) {
        return new AuditObjectiveCommentsFormService(dataService);
    }
}

AuditObjectiveCommentsFormService.factory.$inject = ['dataService'];

export default AuditObjectiveCommentsFormService;
