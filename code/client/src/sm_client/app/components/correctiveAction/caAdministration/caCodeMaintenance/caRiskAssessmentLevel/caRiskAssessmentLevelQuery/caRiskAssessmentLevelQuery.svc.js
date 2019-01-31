// LINT_TAG FCD0A4C500BB73FD4E25956F2FD8BC3A94899A1721E5CB3AD3AC40A358B1379A
'use strict';

class caRiskAssessmentLevelQueryService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    findDMCategory(params) {
        return this.dataService.findDMCategory(params).then(result => result.data);
    }

    static factory(dataService) {
        return new caRiskAssessmentLevelQueryService(dataService);
    }
}

caRiskAssessmentLevelQueryService.factory.$inject = ['dataService'];
export default caRiskAssessmentLevelQueryService;
