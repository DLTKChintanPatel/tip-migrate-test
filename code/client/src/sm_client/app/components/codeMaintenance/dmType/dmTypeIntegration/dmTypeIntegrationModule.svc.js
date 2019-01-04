'use strict';
import $log from 'hlog';

class dmTypeIntegrationModuleService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new dmTypeIntegrationModuleService(dataService);
    }
}

dmTypeIntegrationModuleService.factory.$inject = ['dataService'];
export default dmTypeIntegrationModuleService;