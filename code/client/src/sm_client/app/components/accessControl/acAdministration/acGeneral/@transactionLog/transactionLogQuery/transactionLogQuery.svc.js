// LINT_TAG CC4BDB13F9DCABA732B9644893B182DFDDDFD4BCCEB15A83348BBAC9B07E8C01
'use strict';

class TransactionLogQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new TransactionLogQueryService( dataService );
    }
}

TransactionLogQueryService.factory.$inject = [ 'dataService' ];
export default TransactionLogQueryService;