// LINT_TAG C448C26A3DCB609CF3270F8B5E075C10E53A23713374C9E69220FFF5C360E4BA
'use strict';

class TaskCodeService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    deleteOrReactivateTaskCodeRecord(params) {
        return this.dataService.saveOrUpdateTaskCodeListForCodeMaintenance(params).then(result => result.data);
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new TaskCodeService( dataService );
    }
}

TaskCodeService.factory.$inject = [ 'dataService' ];
export default TaskCodeService;