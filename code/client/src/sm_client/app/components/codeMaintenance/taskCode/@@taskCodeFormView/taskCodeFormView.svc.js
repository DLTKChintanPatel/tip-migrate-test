// LINT_TAG F9C0468D5106D34FD4DB64951FE953576AA0240F83959ADCC8CD0F4F02DE90BE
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
