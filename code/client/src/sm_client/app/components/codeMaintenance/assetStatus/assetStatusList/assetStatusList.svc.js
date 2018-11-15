// LINT_TAG DB57B1A1542449EC6B82FC498DC66C05A7A7001568D110B4B2330FCF60CD9876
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
