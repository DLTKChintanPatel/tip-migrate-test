'use strict';
import $log from 'hlog';

class gtTypeEscalationService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new gtTypeEscalationService(dataService);
    }
}

gtTypeEscalationService.factory.$inject = ['dataService'];
export default gtTypeEscalationService;