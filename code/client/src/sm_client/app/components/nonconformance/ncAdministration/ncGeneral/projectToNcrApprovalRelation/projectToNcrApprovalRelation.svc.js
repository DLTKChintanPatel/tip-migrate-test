// LINT_TAG 758AA9B92FD9F881BEF452A1AE590F742828156573C0A649AE62DF6EAF89BCEF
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
