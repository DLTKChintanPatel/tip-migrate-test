// LINT_TAG 3392DE369F4B51956BDCAEAAEEE5F64C4F8FE35BA6261CF517A5BB295C7D576E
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
