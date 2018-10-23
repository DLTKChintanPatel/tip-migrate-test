// LINT_TAG 84AF701E65ACA5266DE6375EADF5A9C4618E3ABBBF2B2D1E44D566E13FEAC1B5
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