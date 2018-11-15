// LINT_TAG 96FA4560F4C65154EB9AE6BDAD0A223EC554669F9232ED258A9B5EE1E0F33411
'use strict';

class assetStatusFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new assetStatusFormViewService( dataService );
    }
}

assetStatusFormViewService.factory.$inject = [ 'dataService' ];
export default assetStatusFormViewService;
