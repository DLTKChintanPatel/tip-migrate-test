// LINT_TAG 844E0C9BB54895F192A1E220C8194F0AB286028CC920FE00720A10AF7A26B46A
'use strict';
import $log from 'hlog';

class exportDataService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    cloneDataExport(params) {
        this.dataService.cloneDataExport(params);
    }

    static factory (dataService) {
        return new exportDataService(dataService);
    }
}

exportDataService.factory.$inject = ['dataService'];
export default exportDataService;