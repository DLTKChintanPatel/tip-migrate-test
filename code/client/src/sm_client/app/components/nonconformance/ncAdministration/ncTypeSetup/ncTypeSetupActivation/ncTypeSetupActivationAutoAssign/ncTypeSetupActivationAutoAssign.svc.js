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