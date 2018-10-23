// LINT_TAG F6D70D572466D94D7F77120947E37EF0227A8B0CB50C56DD532784A7CC22E151
'use strict';

class approvalGroupFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new approvalGroupFormViewService( dataService );
    }
}

approvalGroupFormViewService.factory.$inject = [ 'dataService' ];
export default approvalGroupFormViewService;
