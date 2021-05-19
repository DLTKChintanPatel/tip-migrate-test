// LINT_TAG B9D9BA1BFDD18CD8DC04CE4F1E22DABF49C2784610160519E2F97900BA0F02CA
'use strict';
import $log from 'hlog';

class fmeEscalationResultService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    validateAssignToData(request) {
        return this.dataService.validateAssignToData(request).then(result => result.data);
    }

    saveFmeEscalationData(request) {
        return this.dataService.saveFmeEscalationData(request).then(result => result.data);
    }

    static factory (dataService) {
        return new fmeEscalationResultService(dataService);
    }
}

fmeEscalationResultService.factory.$inject = [ 'dataService' ];
export default fmeEscalationResultService;