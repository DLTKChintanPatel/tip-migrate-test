// LINT_TAG A114B6B2E27C882AAA11D523F9F85563F51BEF73C0B1A753F8105F205A339F3F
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