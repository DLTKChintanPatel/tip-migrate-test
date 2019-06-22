'use strict';
import $log from 'hlog';

class dmTypeEscalationService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new dmTypeEscalationService(dataService);
    }
}

dmTypeEscalationService.factory.$inject = ['dataService'];
export default dmTypeEscalationService;