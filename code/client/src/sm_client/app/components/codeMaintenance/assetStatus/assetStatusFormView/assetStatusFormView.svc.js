// LINT_TAG 456D608F22786923C4A3DE51D239CB79B5D1FFD24717411B8B5A58C26B67C05C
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
