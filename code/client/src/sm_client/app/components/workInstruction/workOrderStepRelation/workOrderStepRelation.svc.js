// LINT_TAG 4AE42C7AD38A0089B036FA2B3912AC652C66D81B36B650B848A60743C00DAE1F
'use strict';

class workOrderStepRelationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getOperationNotes(request) {
        return this.dataService.getOperationNotes(request).then(result => result.data);
    }

    static factory ( dataService ) {
        return new workOrderStepRelationService( dataService );
    }
}

workOrderStepRelationService.factory.$inject = [ 'dataService' ];
export default workOrderStepRelationService;
