// LINT_TAG 5351D03B80D0E46E2249EBD489544CBDDAD38C410DD236EA181EC03E4F1D1F64
'use strict';
import $log from 'hlog';

class traceableElementTransactionsQueryService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getTraceElemTransactionsQueryResult(request) {
        return this.dataService.getTraceElemTransactionsQueryResult(request).then(result => result.data);
    }

    validateSupplier ( params ) {
        return this.dataService.getSupplierName( params ).then( result => result.data );
    }

    static factory (dataService) {
        return new traceableElementTransactionsQueryService(dataService);
    }
}

traceableElementTransactionsQueryService.factory.$inject = [ 'dataService' ];
export default traceableElementTransactionsQueryService;
