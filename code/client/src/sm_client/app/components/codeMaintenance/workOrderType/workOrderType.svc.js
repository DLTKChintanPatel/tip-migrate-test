// LINT_TAG FC43685491F43BC00519D2424AD2E3516D91C692C2A2EAD79BE455F318E079F1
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