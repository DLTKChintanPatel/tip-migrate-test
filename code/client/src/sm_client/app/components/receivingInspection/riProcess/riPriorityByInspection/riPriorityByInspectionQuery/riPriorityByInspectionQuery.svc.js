// LINT_TAG 8281A51CD182ACB1D2F7665D36B9D76C595841BA265142E9B4D40079F73E4D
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
