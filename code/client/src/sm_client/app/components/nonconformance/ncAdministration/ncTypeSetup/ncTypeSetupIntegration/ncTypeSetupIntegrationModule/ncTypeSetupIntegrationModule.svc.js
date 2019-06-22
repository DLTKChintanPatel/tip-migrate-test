'use strict';
import $log from 'hlog';

class ncTypeSetupIntegrationModuleService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new ncTypeSetupIntegrationModuleService(dataService);
    }
}

ncTypeSetupIntegrationModuleService.factory.$inject = ['dataService'];
export default ncTypeSetupIntegrationModuleService;