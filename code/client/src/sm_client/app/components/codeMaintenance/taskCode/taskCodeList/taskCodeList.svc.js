// LINT_TAG 9CC829F2C66874696212A2D02607C90369220444CC67ADAEDBA0289C5C09B9B0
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