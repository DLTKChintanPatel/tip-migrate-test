'use strict';
import $log from 'hlog';

class sfeInstructionsService {
    constructor(dataService) {
        this.dataService = dataService;
    }
    
    static factory(dataService) {
        return new sfeInstructionsService(dataService);
    }
}

sfeInstructionsService.factory.$inject = ['dataService'];
export default sfeInstructionsService;