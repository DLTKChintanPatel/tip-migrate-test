'use strict';
import $log from 'hlog';

class ncTypeSetupActivationGeneralService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new ncTypeSetupActivationGeneralService(dataService);
    }
}

ncTypeSetupActivationGeneralService.factory.$inject = ['dataService'];
export default ncTypeSetupActivationGeneralService;