// LINT_TAG F362A66E54F8F07AC8892BDF82EDC8D8360C6C8A9B4B6AF3042105E5894EFF0B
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