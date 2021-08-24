// LINT_TAG 2334D375DAA369D1C11A0E2753D22AE8C22DF927B4BFCBFCF08B66EEB436AD9C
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
