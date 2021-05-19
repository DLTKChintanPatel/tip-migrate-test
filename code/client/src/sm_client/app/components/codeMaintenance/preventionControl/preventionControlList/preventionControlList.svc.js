// LINT_TAG 227980932A6E7CD6D96B88266CB6929377711B5AC5132AEA6FAC43F5B0F321A7
'use strict';

class preventionControlListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new preventionControlListService( dataService );
    }
}

preventionControlListService.factory.$inject = [ 'dataService' ];
export default preventionControlListService;