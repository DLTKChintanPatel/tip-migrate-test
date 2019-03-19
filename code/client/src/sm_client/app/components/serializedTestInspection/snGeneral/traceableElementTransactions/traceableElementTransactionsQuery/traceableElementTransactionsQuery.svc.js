// LINT_TAG E00011B8D9CF4AAA748EFA30CEA81664674999949E04A18DE4414FF073C231D5
'use strict';
import $log from 'hlog';

class traceableElementTransactionsQueryService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getTraceElemTransactionsQueryResult(request){
        return this.dataService.getTraceElemTransactionsQueryResult(request).then(result => result.data);
    }

    static factory (dataService) {
        return new traceableElementTransactionsQueryService(dataService);
    }
}


traceableElementTransactionsQueryService.factory.$inject = ['dataService'];
export default traceableElementTransactionsQueryService;
