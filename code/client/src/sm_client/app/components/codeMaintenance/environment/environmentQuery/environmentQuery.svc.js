// LINT_TAG 21F4D0D16692BE0FA9DFA86FB5EA3B47CD3AF601518E2E541F8CC4D9204B438C
'use strict';

class EnvironmentQueryService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getEnvironmentList(params) {
        return this.dataService.getEnvironmentListForCodeMaintenance(params).then(result => result.data);
    }

    static factory(dataService) {
        return new EnvironmentQueryService(dataService);
    }
}

EnvironmentQueryService.factory.$inject = ['dataService'];
export default EnvironmentQueryService;
