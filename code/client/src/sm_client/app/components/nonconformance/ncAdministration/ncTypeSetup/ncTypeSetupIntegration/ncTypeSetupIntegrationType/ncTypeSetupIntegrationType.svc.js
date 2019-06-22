'use strict';
import $log from 'hlog';

class ncTypeSetupIntegrationTypeService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new ncTypeSetupIntegrationTypeService(dataService);
    }
}

ncTypeSetupIntegrationTypeService.factory.$inject = ['dataService'];
export default ncTypeSetupIntegrationTypeService;