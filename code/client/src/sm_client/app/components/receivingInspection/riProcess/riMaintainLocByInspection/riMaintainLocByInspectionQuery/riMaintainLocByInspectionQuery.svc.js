// LINT_TAG FAB81E60CE89F60956B79E1D52B473C4E4BDE27A8194E11A301D79150C884F84
'use strict';

class riMaintainLocByInspectionQueryService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getRiMaintainLocByInspList(params) {
        return this.dataService.getRiMaintainLocByInspList(params).then(result => result.data);
    }

    static factory(dataService) {
        return new riMaintainLocByInspectionQueryService(dataService);
    }
}

riMaintainLocByInspectionQueryService.factory.$inject = ['dataService'];
export default riMaintainLocByInspectionQueryService;
