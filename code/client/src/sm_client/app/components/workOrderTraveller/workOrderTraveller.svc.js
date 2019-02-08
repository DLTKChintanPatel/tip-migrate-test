'use strict';
import $log from 'hlog';

class workordertravellerService {
    constructor(dataService) {
        this.dataService = dataService;
    }
    
    static factory(dataService) {
        return new workordertravellerService(dataService);
    }
}

workordertravellerService.factory.$inject = ['dataService'];
export default workordertravellerService;