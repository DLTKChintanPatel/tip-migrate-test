// LINT_TAG 854ECA61F89815279DF21FB2B5152EF2245DC023AA327CA67543BFE0E4DA6617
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
