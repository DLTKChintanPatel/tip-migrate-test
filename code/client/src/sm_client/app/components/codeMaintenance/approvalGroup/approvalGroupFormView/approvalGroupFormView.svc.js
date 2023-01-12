// LINT_TAG 3E13768E22C3BEA853A6AB8B08C61712B7215B3514AA596E171258145E2711C2
'use strict';

class approvalGroupFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    getApprovalGroupSupplierAccessList(params) {
        return this.dataService
            .getApprovalGroupSupplierAccessList(params)
            .then(result => result.data);
    }

    static factory ( dataService ) {
        return new approvalGroupFormViewService( dataService );
    }
}

approvalGroupFormViewService.factory.$inject = [ 'dataService' ];
export default approvalGroupFormViewService;
