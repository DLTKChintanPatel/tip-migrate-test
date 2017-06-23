'use strict';
import $log from 'hlog';

class caCauseCorrectiveActionService {
    constructor(dataService) {
        this.dataService = dataService;
    }




      static factory(dataService) {
        return new caCauseCorrectiveActionService(dataService);
    }
}

caCauseCorrectiveActionService.factory.$inject = ['dataService'];
export default caCauseCorrectiveActionService;
