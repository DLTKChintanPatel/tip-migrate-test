// LINT_TAG C1586819CFCD351A94FCC91F294C1CAC001EB1E5F87C885C9547A55253C6C55E
'use strict';

class TaskCodeService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new TaskCodeService( dataService );
    }
}

TaskCodeService.factory.$inject = [ 'dataService' ];
export default TaskCodeService;