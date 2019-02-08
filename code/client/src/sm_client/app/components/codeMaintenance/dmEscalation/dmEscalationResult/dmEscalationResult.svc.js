// LINT_TAG 9975E2198E4B2A716D1BB8417A75FA6C9272BFC6EE3564878F9B550B6BF126F8
'use strict';
import $log from 'hlog';

class dmEscalationResultService {
    constructor (dataService) {
        this.dataService = dataService;
    }
    
    updateRecord(params) {
        return this.dataService.updateDmEscalationRecord(params).then(result => result.data);
    }

    static factory (dataService) {
        return new dmEscalationResultService(dataService);
    }
}


dmEscalationResultService.factory.$inject = ['dataService'];
export default dmEscalationResultService;