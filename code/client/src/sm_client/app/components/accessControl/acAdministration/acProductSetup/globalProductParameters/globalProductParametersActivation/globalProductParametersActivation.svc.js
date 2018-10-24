// LINT_TAG 518FEA8F7DE0331FBB2FE7B3F950BF926B9EAD5FB32633D1D06DBF1F4C7D0E02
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