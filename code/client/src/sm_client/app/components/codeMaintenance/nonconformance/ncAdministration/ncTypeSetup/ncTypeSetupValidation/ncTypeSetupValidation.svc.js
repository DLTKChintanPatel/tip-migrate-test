// LINT_TAG FF7B6F83F551DB21D0A2147D901C6575D7FCCE275A9C3A7ABEA09FE46362D054
'use strict';
import $log from 'hlog';

class ncTypeSetupValidationService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new ncTypeSetupValidationService(dataService);
    }
}

ncTypeSetupValidationService.factory.$inject = ['dataService'];
export default ncTypeSetupValidationService;