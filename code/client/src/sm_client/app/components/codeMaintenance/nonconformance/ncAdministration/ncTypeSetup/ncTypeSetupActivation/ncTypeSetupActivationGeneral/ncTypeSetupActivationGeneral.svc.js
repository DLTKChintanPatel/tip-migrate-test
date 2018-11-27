// LINT_TAG D5E91C7C73DEBDF299D907D747C72FCB9312B6657D32946CFF338169A8FF07C8
'use strict';
import $log from 'hlog';

class ncTypeSetupActivationGeneralService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new ncTypeSetupActivationGeneralService(dataService);
    }
}

ncTypeSetupActivationGeneralService.factory.$inject = ['dataService'];
export default ncTypeSetupActivationGeneralService;