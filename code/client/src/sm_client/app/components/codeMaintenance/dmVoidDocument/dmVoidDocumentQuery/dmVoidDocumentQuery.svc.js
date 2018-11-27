// LINT_TAG 40C123BAC0C50E294DCE8731537958E443573D281EF2BCF234BB0025025F8DD2
'use strict';
import $log from 'hlog';

class dmVoidDocumentQueryService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new dmVoidDocumentQueryService(dataService);
    }
}

dmVoidDocumentQueryService.factory.$inject = ['dataService'];
export default dmVoidDocumentQueryService;