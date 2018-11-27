// LINT_TAG 94BBBA119A8EE5F721DF083AB3FCBF6255F9CFF5856391A596D695672C838B58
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