'use strict';
import $log from 'hlog';

class caIdentificationService {
    constructor(dataService) {
        this.dataService = dataService;
    }




      static factory(dataService) {
        return new caIdentificationService(dataService);
    }
}

caIdentificationService.factory.$inject = ['dataService'];
export default caIdentificationService;
