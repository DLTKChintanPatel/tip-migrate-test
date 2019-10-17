// LINT_TAG 7BC56970FDF531CB5306A364FA7DEDBEFB87C039526C820123DDE26F0B40E83C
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
