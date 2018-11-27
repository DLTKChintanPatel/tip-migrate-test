// LINT_TAG C7C5025120772A0F65F3B5E78582B330405B7B17F2F830CE6E4275A667F952B9
'use strict';
import $log from 'hlog';

class ncTypeSetupActivationAutoAssignService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new ncTypeSetupActivationAutoAssignService(dataService);
    }
}

ncTypeSetupActivationAutoAssignService.factory.$inject = ['dataService'];
export default ncTypeSetupActivationAutoAssignService;