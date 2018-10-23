// LINT_TAG 738E44975F1F601F310E52400E1176ED11755FE7BF24169F6652BAC6E2F8339B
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
