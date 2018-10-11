// LINT_TAG 3D237E23AC15473972801FB3772A82CA46E936FE8D3E3DFA71A264F6CAFC9414
'use strict';

class customerMasterListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new customerMasterListService( dataService );
    }
}

customerMasterListService.factory.$inject = [ 'dataService' ];
export default customerMasterListService;