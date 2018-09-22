// LINT_TAG 2839FF4CF03BAD3CCCAF04F1132E997555028EE7BB04DA4AF207FDF9488B1827
'use strict';
import $log from 'hlog';

class factoryToOperationRelationListService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new factoryToOperationRelationListService(dataService);
    }
}

factoryToOperationRelationListService.$inject = ['dataService'];
export default factoryToOperationRelationListService;