// LINT_TAG A3F67D6D096ED673A2B27CA72B5354C8B096F15B8B599A633ED2E32843C81D9
'use strict';

class assetStatusListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new assetStatusListService( dataService );
    }
}

assetStatusListService.factory.$inject = [ 'dataService' ];
export default assetStatusListService;
