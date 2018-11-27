// LINT_TAG 78B26029A812930AFE9C13F8D677B91DE6B7C663A42A8AD4818F3315BE042E87
'use strict';

class riPriorityByInspectionQueryService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getRiPriorityByInspList(params) {
        return this.dataService.getRiPriorityByInspList(params).then(result => result.data);
    }

    static factory(dataService) {
        return new riPriorityByInspectionQueryService(dataService);
    }
}

riPriorityByInspectionQueryService.factory.$inject = ['dataService'];
export default riPriorityByInspectionQueryService;
