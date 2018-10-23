// LINT_TAG A7B0E01EB12A58610EC9382A20649DE5CACDFD1934A330D2BCA940BE6BA0F3A6
'use strict';
import $log from 'hlog';

class globalProductParametersCompanySetupService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new globalProductParametersCompanySetupService(dataService);
    }
}

globalProductParametersCompanySetupService.factory.$inject = ['dataService'];
export default globalProductParametersCompanySetupService;