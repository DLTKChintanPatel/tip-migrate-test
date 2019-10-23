// LINT_TAG 4585524B9AD79228E1E565E368F4C4A8CFD57A14F7403619BB7E1C07AB8E5B03
'use strict';

class CaReportsToChRelationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new CaReportsToChRelationService(dataService);
    }
}

CaReportsToChRelationService.factory.$inject = [ 'dataService' ];
export default CaReportsToChRelationService;