// LINT_TAG 687E28F328D76C76BDB45355CC3417EABE19698E78EDD4E701E144F95C162836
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
