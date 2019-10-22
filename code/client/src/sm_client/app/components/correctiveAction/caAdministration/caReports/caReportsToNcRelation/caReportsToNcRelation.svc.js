// LINT_TAG 605063DA1CCD400FB9D13EF98F0378A25D97D36676731A2805DB70A719B326EF
'use strict';

class CaReportsToNcRelationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new CaReportsToNcRelationService(dataService);
    }
}

CaReportsToNcRelationService.factory.$inject = [ 'dataService' ];
export default CaReportsToNcRelationService;