// LINT_TAG E1AE7C4E97FEAE6648451A729C1888E6AB04CFBCAAF02A856D959A3D4C0D1BC3
'use strict';

class factoryCodeFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new factoryCodeFormViewService( dataService );
    }
}

factoryCodeFormViewService.factory.$inject = [ 'dataService' ];
export default factoryCodeFormViewService;
