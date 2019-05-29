// LINT_TAG 9B80E1DC653E67C29554753BFC8DAA21BF0B98F286F5AFE8ABA4DDA8755851E7
'use strict';

class productGroupFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new productGroupFormViewService( dataService );
    }
}

productGroupFormViewService.factory.$inject = [ 'dataService' ];
export default productGroupFormViewService;
