// LINT_TAG E1A9D62C286F9B1049C7CDAA2E86DD864839A8AC0D6C7FD1492E23A8F49218C0
'use strict';

class RskProcessReportTypeGeneralService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new RskProcessReportTypeGeneralService(dataService);
    }
}

RskProcessReportTypeGeneralService.factory.$inject = [ 'dataService' ];
export default RskProcessReportTypeGeneralService;