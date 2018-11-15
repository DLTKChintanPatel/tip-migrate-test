// LINT_TAG 7EB6878614D7AEB49DABA7DEF1ACA6C6C415BB94F225D3773E62B47E815AEE9F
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
