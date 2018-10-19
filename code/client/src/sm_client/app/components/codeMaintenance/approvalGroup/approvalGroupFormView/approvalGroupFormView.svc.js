// LINT_TAG BB0C34653593158CBE7711A0E275691E474AE95CD48499FE038AD1E8AE0576FA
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
