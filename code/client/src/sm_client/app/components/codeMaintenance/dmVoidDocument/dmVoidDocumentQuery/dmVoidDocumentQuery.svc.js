// LINT_TAG 63DF7321F397C4156C132409713D8A1CDFB42783A0ABA968C9B65E3EF8DB7305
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