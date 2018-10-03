// LINT_TAG C01DD63E4CFB0A7619B8A5A4CEB9536E87E1AD1CB8C9FCBF5043E1D30EC13090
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