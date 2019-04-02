// LINT_TAG 7B8EEFF44DB4AB8FC5981489352E08D66C92B2A80BA36C208DC7F9611EEE500
'use strict';
class gtMasterViewTransactionService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new gtMasterViewTransactionService( dataService );
    }
}
gtMasterViewTransactionService.factory.$inject = [ 'dataService' ];
export default gtMasterViewTransactionService;