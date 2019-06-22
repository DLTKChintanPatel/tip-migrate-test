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