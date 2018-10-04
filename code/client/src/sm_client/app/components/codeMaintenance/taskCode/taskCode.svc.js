// LINT_TAG 112432A97DD9D74A585F5726B25AFA637A05C7AC96F4AC5E194D44925F7A7C6B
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