// LINT_TAG F339A5B10CE5141942816A3CD8E12F5354661B8F2115307994E45F3CAACB4FE8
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
