// LINT_TAG 5572706E2F2E43A08AF76DDCAD753D0D42016F10D88EC4D29A388BB1D2769A5E
'use strict';

class TmReportsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new TmReportsService(dataService);
    }
}

TmReportsService.factory.$inject = [ 'dataService' ];
export default TmReportsService;
