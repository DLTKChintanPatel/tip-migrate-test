// LINT_TAG F9AB0988C714BE2A00E724A9ED7CFD5D64D298EEACEA58D6427DA4DBBAC24539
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
