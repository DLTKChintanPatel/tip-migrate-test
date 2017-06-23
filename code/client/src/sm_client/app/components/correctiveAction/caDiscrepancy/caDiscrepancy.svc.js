'use strict';
import $log from 'hlog';

class caDiscrepancyService {
    constructor(dataService) {
        this.dataService = dataService;
    }




      static factory(dataService) {
        return new caDiscrepancyService(dataService);
    }
}

caDiscrepancyService.factory.$inject = ['dataService'];
export default caDiscrepancyService;
