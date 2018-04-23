'use strict';
import $log from 'hlog';

class sfeIPInspectInspectService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new sfeIPInspectInspectService(dataService);
    }
}

sfeIPInspectInspectService.factory.$inject = ['dataService'];
export default sfeIPInspectInspectService;
