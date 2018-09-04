'use strict';
import $log from 'hlog';

class ncTypeSetupVoidRevReassignService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new ncTypeSetupVoidRevReassignService(dataService);
    }
}

ncTypeSetupVoidRevReassignService.factory.$inject = ['dataService'];
export default ncTypeSetupVoidRevReassignService;