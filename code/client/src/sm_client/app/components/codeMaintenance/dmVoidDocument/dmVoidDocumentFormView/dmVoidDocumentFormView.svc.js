// LINT_TAG 1D1133509AF674847285851A24C3AE8CB2006E7A06BE464EFE14B746A7CC2F00
'use strict';
import $log from 'hlog';

class dmVoidDocumentFormViewService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new dmVoidDocumentFormViewService(dataService);
    }
}


dmVoidDocumentFormViewService.factory.$inject = ['dataService'];
export default dmVoidDocumentFormViewService;