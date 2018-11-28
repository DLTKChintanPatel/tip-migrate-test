// LINT_TAG A207EAAD6B2161D8F6909A8964393B33088170ED036E70D8148CABF05C00FB5
'use strict';
import $log from 'hlog';

class ncTypeSetupVoidRevReassignService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new ncTypeSetupVoidRevReassignService(dataService);
    }
}

ncTypeSetupVoidRevReassignService.factory.$inject = ['dataService'];
export default ncTypeSetupVoidRevReassignService;