// LINT_TAG 1210ACE17262DF680A1BAEBFCCF79D7A6D9921F032EA1A6D806E6CC6931EC97D
'use strict';

class ProgramToPlanApprovalRelationQueryQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getProgramCodeList(params) {
        return this.dataService.getProgramCodeList(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new ProgramToPlanApprovalRelationQueryQueryService( dataService );
    }
}

ProgramToPlanApprovalRelationQueryQueryService.factory.$inject = [ 'dataService' ];
export default ProgramToPlanApprovalRelationQueryQueryService;