// LINT_TAG 3039E32E9CBCA9302C074875B1535BE643DF0212261311E6BABED937D2DC251B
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