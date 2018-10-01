// LINT_TAG 25EEBF358789399AC023795214414FF1219C16F949BA928610E191566CD6E46B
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