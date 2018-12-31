// LINT_TAG 63DF7321F397C4156C132409713D8A1CDFB42783A0ABA968C9B65E3EF8DB7305
'use strict';
import $log from 'hlog';

class dmSecondaryDocumentService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new dmSecondaryDocumentService(dataService);
    }
}

dmSecondaryDocumentService.factory.$inject = ['dataService'];
export default dmSecondaryDocumentService;