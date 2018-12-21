// LINT_TAG 2695DD1E236E13EED2AB0AC7980665E28BEE0BEAF2B8BDB07091BFCF762BD411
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