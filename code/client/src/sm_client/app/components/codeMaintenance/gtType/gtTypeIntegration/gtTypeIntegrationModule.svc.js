'use strict';
import $log from 'hlog';

class gtTypeIntegrationModuleService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new gtTypeIntegrationModuleService(dataService);
    }
}

gtTypeIntegrationModuleService.factory.$inject = ['dataService'];
export default gtTypeIntegrationModuleService;