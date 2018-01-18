'use strict';
import $log from 'hlog';

class ncApprovalsService {
    constructor(dataService) {
        this.dataService = dataService;
    }


      static factory(dataService) {
        return new ncApprovalsService(dataService);
    }
}

ncApprovalsService.factory.$inject = ['dataService'];
export default ncApprovalsService;
