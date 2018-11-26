// LINT_TAG 9B243CC62D90D4714850B8581AB6FDDAD760869862C65766678DFF7A0E41180E
'use strict';
import $log from 'hlog';

class dmVoidDocumentListService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new dmVoidDocumentListService(dataService);
    }
}

dmVoidDocumentListService.factory.$inject = ['dataService'];
export default dmVoidDocumentListService;