// LINT_TAG EDCF10952B43DCA28804E20F3BA2ABCA4CCC102BDA0EDA0E078E3CE5D86CEC3D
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