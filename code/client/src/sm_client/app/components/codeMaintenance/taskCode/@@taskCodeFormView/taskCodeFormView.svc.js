// LINT_TAG DCF591C7A745BDCDAEA2018C845A00438E939B881C08C78C519042CBC8837EB6
'use strict';

class TaskCodeFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    saveOrUpdateRecord(params) {
        return this.dataService.saveOrUpdateTaskCodeListForCodeMaintenance(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new TaskCodeFormViewService( dataService );
    }
}

TaskCodeFormViewService.factory.$inject = [ 'dataService' ];
export default TaskCodeFormViewService;
