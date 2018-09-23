// LINT_TAG C1FF6E673A2147443A391CEA9474C62D5B81C1D453CA88F138E173413DC9B2C5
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
