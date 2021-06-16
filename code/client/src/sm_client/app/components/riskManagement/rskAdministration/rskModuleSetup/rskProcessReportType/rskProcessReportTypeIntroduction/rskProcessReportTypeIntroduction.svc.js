// LINT_TAG 14B4EE1E0895EB2603570672A8968ECDB0C2244C5BC699BE39257A11472C7C2
'use strict';

class RskProcessReportTypeIntroductionService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new RskProcessReportTypeIntroductionService(dataService);
    }
}

RskProcessReportTypeIntroductionService.factory.$inject = [ 'dataService' ];
export default RskProcessReportTypeIntroductionService;