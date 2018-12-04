'use strict';
import $log from 'hlog';

class dmTypeValidationService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new dmTypeValidationService(dataService);
    }
}

dmTypeValidationService.factory.$inject = ['dataService'];
export default dmTypeValidationService;