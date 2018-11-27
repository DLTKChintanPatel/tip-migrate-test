// LINT_TAG 8B59163F3A5CE2A0EA393EA8AD2DD88493D07B28C629D75FC9C989C6874A9024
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
