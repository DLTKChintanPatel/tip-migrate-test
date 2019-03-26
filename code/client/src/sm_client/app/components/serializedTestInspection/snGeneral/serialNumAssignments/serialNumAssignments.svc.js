// LINT_TAG 5086FB56AD7F4011658FC77B592307F37BA12C2D4BDA3CDD6049B837B71495D4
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
