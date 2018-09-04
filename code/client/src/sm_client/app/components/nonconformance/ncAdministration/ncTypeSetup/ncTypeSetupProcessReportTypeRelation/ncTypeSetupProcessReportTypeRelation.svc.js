'use strict';
import $log from 'hlog';

class ncTypeSetupProcessReportTypeRelationService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new ncTypeSetupProcessReportTypeRelationService(dataService);
    }
}

ncTypeSetupProcessReportTypeRelationService.factory.$inject = ['dataService'];
export default ncTypeSetupProcessReportTypeRelationService;