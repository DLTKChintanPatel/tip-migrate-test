'use strict';
import $log from 'hlog';

class deviceApprovalService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new deviceApprovalService(dataService);
    }

    getCheckDeviceApproval(qryParms) {
        $log.info('getCheckDeviceApproval()', qryParms);
        return this.dataService.getCheckDeviceApproval(qryParms).then(result => result.data);                    
    }

    getapproveDeviceApproval(qryParms) {
        $log.info('getapproveDeviceApproval()', qryParms);
        return this.dataService.getapproveDeviceApproval(qryParms).then(result => result.data);                    
    }

    getSnSetup() {
        return this.dataService.getSnSetup().then(result => result.data);                    
    }
}

deviceApprovalService.factory.$inject = ['dataService'];
export default deviceApprovalService;
