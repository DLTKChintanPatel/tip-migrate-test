// LINT_TAG DBB4D1171BD754762231C1926A33D06015357A685A7A515D678EBB102FC7B4D0
'use strict';

class customerMasterGeneralService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new customerMasterGeneralService( dataService );
    }
}

customerMasterGeneralService.factory.$inject = [ 'dataService' ];
export default customerMasterGeneralService;
