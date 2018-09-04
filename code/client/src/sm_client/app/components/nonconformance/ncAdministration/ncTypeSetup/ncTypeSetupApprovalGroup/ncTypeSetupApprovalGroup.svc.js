'use strict';
import $log from 'hlog';

class ncTypeSetupApprovalGroupService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new ncTypeSetupApprovalGroupService(dataService);
    }
}

ncTypeSetupApprovalGroupService.factory.$inject = ['dataService'];
export default ncTypeSetupApprovalGroupService;