// LINT_TAG 5D29F95D19DAAB0DF4FC396B4C39B5FE54EA239DC47E98B06DA235847F541199
'use strict';
import $log from 'hlog';

class importDataService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    cloneDataImport(params) {
        this.dataService.cloneDataImport(params);
    }

    static factory (dataService) {
        return new importDataService(dataService);
    }
}

importDataService.factory.$inject = ['dataService'];
export default importDataService;