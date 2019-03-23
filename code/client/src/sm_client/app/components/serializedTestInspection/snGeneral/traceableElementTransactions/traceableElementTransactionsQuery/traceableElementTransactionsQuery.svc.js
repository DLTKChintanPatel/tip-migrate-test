// LINT_TAG ECD4B8357146FC7F5C6A7337AC9F5D201A9461BC8B8EE26588B9EEDE77444348
'use strict';
import $log from 'hlog';

class traceableElementTransactionsQueryService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getTraceElemTransactionsQueryResult(request){
        return this.dataService.getTraceElemTransactionsQueryResult(request).then(result => result.data);
    }

    validateSupplier ( params ) {
        return this.dataService.getSupplierName( params ).then( result => result.data );
    }

    static factory (dataService) {
        return new traceableElementTransactionsQueryService(dataService);
    }
}


traceableElementTransactionsQueryService.factory.$inject = ['dataService'];
export default traceableElementTransactionsQueryService;
