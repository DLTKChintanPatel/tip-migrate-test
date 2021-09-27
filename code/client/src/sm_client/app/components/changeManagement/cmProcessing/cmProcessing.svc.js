// LINT_TAG 451994CC1FA4F861776C4C3885DC2A6BDDC14346D237EFBA7BC1963C57EE7B1E
'use strict';

class CmProcessingService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getCmTaskPlanList(params) {
        return this.dataService.getCmTaskPlanList(params).then(result => result.data);
    }

    static factory(dataService) {
        return new CmProcessingService(dataService);
    }
}

CmProcessingService.factory.$inject = [ 'dataService' ];
export default CmProcessingService;
