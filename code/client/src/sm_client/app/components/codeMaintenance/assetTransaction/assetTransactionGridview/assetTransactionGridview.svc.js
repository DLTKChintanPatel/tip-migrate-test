// LINT_TAG 7B8EEFF44DB4AB8FC5981489352E08D66C92B2A80BA36C208DC7F9611EEE500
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