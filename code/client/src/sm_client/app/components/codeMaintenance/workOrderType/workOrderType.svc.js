// LINT_TAG 3D8E826731CBEAF95B53F26ABF89E7F836277C6B1AEFFC757BA3F70222C27BC4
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