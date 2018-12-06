'use strict';
import $log from 'hlog';

class dmTypeIntegrationService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new dmTypeIntegrationService(dataService);
    }
}

dmTypeIntegrationService.factory.$inject = ['dataService'];
export default dmTypeIntegrationService;