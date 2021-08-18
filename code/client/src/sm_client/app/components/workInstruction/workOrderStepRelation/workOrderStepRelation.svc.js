// LINT_TAG 7E7B0B528E807863A3C2EC845D7A9C122B675180BC8550E761F8E52A3A37B735
'use strict';

class workOrderStepRelationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getOperationNotes(request) {
        return this.dataService.getOperationNotes(request).then(result => result.data);
    }

    getSfePwadmin(params) {
        return this.dataService.getSFEPwAdmin(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new workOrderStepRelationService( dataService );
    }
}

workOrderStepRelationService.factory.$inject = [ 'dataService' ];
export default workOrderStepRelationService;
