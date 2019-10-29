// LINT_TAG EE15975515FC5240AF7FF91DCDFE08D47015343C80937B17183CDD255014E2FB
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