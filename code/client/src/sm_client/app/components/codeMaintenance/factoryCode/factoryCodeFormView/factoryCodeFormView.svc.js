// LINT_TAG 4BDBB6CD342EDF21AAD6A825A698AC689A4D4746FA3DE300269D2FEE6D8A30E4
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
