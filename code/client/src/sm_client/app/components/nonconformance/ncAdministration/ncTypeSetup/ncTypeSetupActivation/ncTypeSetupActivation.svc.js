'use strict';
import $log from 'hlog';

class ncTypeSetupActivationService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new ncTypeSetupActivationService(dataService);
    }
}

ncTypeSetupActivationService.factory.$inject = ['dataService'];
export default ncTypeSetupActivationService;