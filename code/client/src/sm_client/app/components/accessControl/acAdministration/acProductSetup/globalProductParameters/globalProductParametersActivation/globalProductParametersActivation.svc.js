// LINT_TAG 81CECAC217DC4B35C74A16A6016EEF628BC6680E1F5316D635E0138046D74538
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