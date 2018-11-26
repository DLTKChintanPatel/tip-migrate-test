// LINT_TAG 2038CBBE5EBA0C85AA63D32C33DA610CE970C3A1C0FFAADCE75E46002508417D
'use strict';
import $log from 'hlog';

class dmVoidDocumentFormService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    voidNonconform(params) {
        return this.dataService.voidNonconformance(params).then(result => result.data);
    }

    static factory (dataService) {
        return new dmVoidDocumentFormService(dataService);
    }
}

dmVoidDocumentFormService.factory.$inject = ['dataService'];
export default dmVoidDocumentFormService;