// LINT_TAG 5EBAAB50ACB919A8924AB418AF42756107E71E4BFFECE75D164B1DBBD5643A0F
'use strict';
import $log from 'hlog';

class globalProductParametersActivationService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new globalProductParametersActivationService(dataService);
    }
}

globalProductParametersActivationService.factory.$inject = ['dataService'];
export default globalProductParametersActivationService;