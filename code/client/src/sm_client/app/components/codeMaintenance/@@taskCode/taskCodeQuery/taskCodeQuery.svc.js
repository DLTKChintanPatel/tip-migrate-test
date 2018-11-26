// LINT_TAG 147BF0D074E1B955EC4C0ECC185619A0737BC4B0426D4F58BEB68023E5F0F2E2
'use strict';

class TaskCodeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getTaskCodeList(params) {
        return this.dataService.getTaskCodeListForCodeMaintenance(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new TaskCodeQueryService( dataService );
    }
}

TaskCodeQueryService.factory.$inject = [ 'dataService' ];
export default TaskCodeQueryService;