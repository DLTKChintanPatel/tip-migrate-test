'use strict';
import $log from 'hlog';

class caClosureService {
    constructor(dataService) {
        this.dataService = dataService;
    }




      static factory(dataService) {
        return new caClosureService(dataService);
    }
}

caClosureService.factory.$inject = ['dataService'];
export default caClosureService;
