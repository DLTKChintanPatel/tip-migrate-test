// LINT_TAG CB719E672E6A3DD36A1088A40CDD461497CA532F8432B163D7020082D890EB08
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