// LINT_TAG B66D9FD6773546B044FF94C0F9B9BB5CFDD7BB3A1243B0CF4EF52FD918C694FD
'use strict';

class ProjectToProgramRelationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
	
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new ProjectToProgramRelationService( dataService );
    }
}

ProjectToProgramRelationService.factory.$inject = [ 'dataService' ];
export default ProjectToProgramRelationService;
