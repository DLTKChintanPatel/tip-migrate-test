'use strict';
import $log from 'hlog';

class sfeIPInspectResultService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new sfeIPInspectResultService(dataService);
    }
}

sfeIPInspectResultService.factory.$inject = ['dataService'];
export default sfeIPInspectResultService;
