// LINT_TAG 4B18C92530CB9F34C37E9F2C6F1DC0EAB323EA334E20F19CACD2154908D6195D
'use strict';
import $log from 'hlog';

class rskEscalationResultService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    validateAssignToData(request) {
        return this.dataService.validateAssignToData(request).then(result => result.data);
    }

    saveRskEscalationData(request) {
        return this.dataService.saveRskEscalationData(request).then(result => result.data);
    }

    static factory (dataService) {
        return new rskEscalationResultService(dataService);
    }
}

rskEscalationResultService.factory.$inject = [ 'dataService' ];
export default rskEscalationResultService;