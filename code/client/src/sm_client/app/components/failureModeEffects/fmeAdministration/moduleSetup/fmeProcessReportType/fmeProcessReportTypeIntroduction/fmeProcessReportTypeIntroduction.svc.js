// LINT_TAG 6EA45B49B8865DF5C5B929D2EDCF80E65A5944D7208DF325C407B3F48B5E8997
'use strict';

class FmeProcessReportTypeIntroductionService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new FmeProcessReportTypeIntroductionService(dataService);
    }
}

FmeProcessReportTypeIntroductionService.factory.$inject = [ 'dataService' ];
export default FmeProcessReportTypeIntroductionService;