// LINT_TAG A8E97664D6FBC527A337AE92D98DBBF8FE33E9C6EE1B687287EC3AC6AB5ADC3E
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
