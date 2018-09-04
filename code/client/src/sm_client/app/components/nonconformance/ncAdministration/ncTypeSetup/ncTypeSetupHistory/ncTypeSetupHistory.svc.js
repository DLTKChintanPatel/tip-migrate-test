'use strict';
import $log from 'hlog';

class ncTypeSetupHistoryService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new ncTypeSetupHistoryService(dataService);
    }
}

ncTypeSetupHistoryService.factory.$inject = ['dataService'];
export default ncTypeSetupHistoryService;