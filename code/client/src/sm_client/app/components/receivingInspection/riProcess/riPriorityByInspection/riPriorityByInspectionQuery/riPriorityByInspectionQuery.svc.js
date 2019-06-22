// LINT_TAG C1016FCD8B90EC5DD6BE2B115EF01C48C1BB332A45AD9706260C15847AEB59B8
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
