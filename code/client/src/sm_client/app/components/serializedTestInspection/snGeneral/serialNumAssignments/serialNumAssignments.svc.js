// LINT_TAG E08A9972D46FE0154F743047C4C0B43FE8FCB24C71F56741A8B49AC659C82BA8
'use strict';

class SerialNumAssignmentsService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new SerialNumAssignmentsService( dataService );
    }
}

SerialNumAssignmentsService.factory.$inject = [ 'dataService' ];
export default SerialNumAssignmentsService;
