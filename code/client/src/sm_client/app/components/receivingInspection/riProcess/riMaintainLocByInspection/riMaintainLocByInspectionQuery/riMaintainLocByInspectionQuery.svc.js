// LINT_TAG 4016A726A31B861199907F74B82A1F22B15295AFF385999E2228B9484FE6975F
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
