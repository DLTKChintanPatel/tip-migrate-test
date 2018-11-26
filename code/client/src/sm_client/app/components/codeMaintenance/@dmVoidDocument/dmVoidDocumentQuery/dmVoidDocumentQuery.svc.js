// LINT_TAG 4863DC1580232FCAF0D8369FFFEE81E8AC20F4FD3A8D58466EBFC34A7F975617
'use strict';
import $log from 'hlog';

class dmVoidDocumentQueryService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    runQuery(params) {
        return this.dataService.getDMVoidDocumentList(params).then(result => result.data);
    }

    static factory (dataService) {
        return new dmVoidDocumentQueryService(dataService);
    }
}

dmVoidDocumentQueryService.factory.$inject = ['dataService'];
export default dmVoidDocumentQueryService;