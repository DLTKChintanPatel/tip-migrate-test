// LINT_TAG 893173DD4BAA6E9B0D496CCEDAD4F1A72FD76BA40FB93D2F9A374F148736F8DB
'use strict';

class ProgramToPlanApprovalRelationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
	
    static factory ( dataService ) {
        return new ProgramToPlanApprovalRelationService( dataService );
    }
}

ProgramToPlanApprovalRelationService.factory.$inject = [ 'dataService' ];
export default ProgramToPlanApprovalRelationService;
