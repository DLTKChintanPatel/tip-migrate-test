// LINT_TAG 77D4703E2B75813C95FA78C3CA499212B6DF70923AE0DEE895142446C37768D
'use strict';

class assetStatusQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new assetStatusQueryService( dataService );
    }
}

assetStatusQueryService.factory.$inject = [ 'dataService' ];
export default assetStatusQueryService;
