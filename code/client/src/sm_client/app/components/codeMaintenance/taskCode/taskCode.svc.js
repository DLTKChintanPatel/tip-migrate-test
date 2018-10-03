// LINT_TAG 4462C8FC2CA65277604702A382DDE2D524639A3D7A69C6BE03868878D73B43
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