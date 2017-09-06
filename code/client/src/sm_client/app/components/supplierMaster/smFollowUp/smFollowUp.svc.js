'use strict';
import $log from 'hlog';

class caFollowUpService {
    constructor(dataService) {
        this.dataService = dataService;
    }




      static factory(dataService) {
        return new caFollowUpService(dataService);
    }
}

caFollowUpService.factory.$inject = ['dataService'];
export default caFollowUpService;
