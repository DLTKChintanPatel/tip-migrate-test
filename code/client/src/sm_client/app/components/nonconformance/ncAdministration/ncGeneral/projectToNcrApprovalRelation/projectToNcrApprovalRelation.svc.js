// LINT_TAG 16AD66B4661B7EE5C4662A1482C654672DA472B0DA9D0E938870625814A86FEC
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
