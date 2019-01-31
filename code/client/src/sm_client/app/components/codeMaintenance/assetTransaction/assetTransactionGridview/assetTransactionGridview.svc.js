// LINT_TAG C9454078806BE366434B316482B15945C0FC7C9EDE7F65C5A0753FC328825C88
'use strict';
class assetTransactionGridViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    queryGtAssetTrans(params) {
        return this.dataService.queryGtAssetTrans( params ).then( result => result.data );
    }

    static factory ( dataService ) {
        return new assetTransactionGridViewService( dataService );
    }
}
assetTransactionGridViewService.factory.$inject = [ 'dataService' ];
export default assetTransactionGridViewService;