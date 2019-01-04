'use strict';
import $log from 'hlog';

class gtTypeValidationService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new gtTypeValidationService(dataService);
    }
}

gtTypeValidationService.factory.$inject = ['dataService'];
export default gtTypeValidationService;