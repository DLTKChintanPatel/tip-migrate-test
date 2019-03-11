// LINT_TAG 95F8BAB7E8B524FBCB7F36FACB43653EA0EFA1A109794B429A8377279274D1F6
'use strict';

class snParamsTestInspectionService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new snParamsTestInspectionService( dataService );
    }
}

snParamsTestInspectionService.factory.$inject = [ 'dataService' ];
export default snParamsTestInspectionService;
