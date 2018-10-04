// LINT_TAG DF764EA71D81C8CF86D79A7E0297490400A5E29853990FE29CC5DC106E111F35
'use strict';

class WorkOrderTypeService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new WorkOrderTypeService( dataService );
    }
}

WorkOrderTypeService.factory.$inject = [ 'dataService' ];
export default WorkOrderTypeService;