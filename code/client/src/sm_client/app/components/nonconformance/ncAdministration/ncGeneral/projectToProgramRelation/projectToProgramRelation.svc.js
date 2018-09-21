// LINT_TAG 304527E3E261826C8B17D5B38DA0FD6615D5C32306F4DCFD344449D2D2983C11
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
