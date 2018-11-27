// LINT_TAG 3A7521CE37937EF944FDDD8640394542A080E4582BD2B70EEC85F20DB4E12726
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