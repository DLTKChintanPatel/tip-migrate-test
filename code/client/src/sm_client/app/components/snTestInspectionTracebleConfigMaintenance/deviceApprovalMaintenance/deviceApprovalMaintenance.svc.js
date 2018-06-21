'use strict';

class deviceApprovalMaintenanceService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getSnSetup() {
        return this.dataService.getSnSetup().then(result => result.data);                    
    }

    saveSnSetup(params) {
        return this.dataService.saveSnSetup(params).then(result => result.data);                    
    }

    static factory ( dataService ) {
        return new deviceApprovalMaintenanceService( dataService );
    }
}

deviceApprovalMaintenanceService.factory.$inject = [ 'dataService' ];
export default deviceApprovalMaintenanceService;
