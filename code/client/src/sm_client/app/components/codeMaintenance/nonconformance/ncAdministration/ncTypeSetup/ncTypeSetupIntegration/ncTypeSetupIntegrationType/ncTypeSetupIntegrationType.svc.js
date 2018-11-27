// LINT_TAG B14923F8D790B8DB79B9FBC76A204BA0FD7014A69532AC66BB39979765492DF2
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