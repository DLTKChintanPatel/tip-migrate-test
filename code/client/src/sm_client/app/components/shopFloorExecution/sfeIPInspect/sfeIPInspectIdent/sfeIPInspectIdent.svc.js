'use strict';
import $log from 'hlog';

class sfeIPInspectIdentService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new sfeIPInspectIdentService(dataService);
    }
}

sfeIPInspectIdentService.factory.$inject = ['dataService'];
export default sfeIPInspectIdentService;
