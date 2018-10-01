// LINT_TAG 6892A210467A7D50291B045C0056E96FB1756540F7AEA40A0F14ADF69A18B322
'use strict';

class ProjectToNcrApprovalRelationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
	
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new ProjectToNcrApprovalRelationService( dataService );
    }
}

ProjectToNcrApprovalRelationService.factory.$inject = [ 'dataService' ];
export default ProjectToNcrApprovalRelationService;
