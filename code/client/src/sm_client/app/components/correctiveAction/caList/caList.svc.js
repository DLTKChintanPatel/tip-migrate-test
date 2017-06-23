'use strict';
import $log from 'hlog';

class caListService {
    constructor(dataService) {
        this.dataService = dataService;
    }




      static factory(dataService) {
        return new caListService(dataService);
    }
}

caListService.factory.$inject = ['dataService'];
export default caListService;
