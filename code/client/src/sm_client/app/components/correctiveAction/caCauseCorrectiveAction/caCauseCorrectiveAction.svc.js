'use strict';
import $log from 'hlog';

class caCauseCorrectiveActionService {
    constructor(dataService) {
        this.dataService = dataService;
    }
    
    getMemoText(request) {
        return this.dataService.getMemo(request).then(result => result.data);
    }

    saveCaDiscrepancy(request) {
        return this.dataService.saveCauseCorrectiveAction(request).then(result => result.data);
    }

    static factory(dataService) {
        return new caCauseCorrectiveActionService(dataService);
    }
}

caCauseCorrectiveActionService.factory.$inject = ['dataService'];
export default caCauseCorrectiveActionService;
