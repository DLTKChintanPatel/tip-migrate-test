'use strict';
import $log from 'hlog';

class ncTypeSetupEscalationService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new ncTypeSetupEscalationService(dataService);
    }
}

ncTypeSetupEscalationService.factory.$inject = ['dataService'];
export default ncTypeSetupEscalationService;