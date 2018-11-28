// LINT_TAG FCCBFCA2699D4027D3F2B067006FE42EE38A666AB9AD8C7B6C8E51BF41480316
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