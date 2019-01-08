// LINT_TAG E11515BCB7C771261194C039AF3F0135E006B0964F75B68D28EE1EEB4479424A
'use strict';

class TmRoomSetupService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new TmRoomSetupService( dataService );
    }
}

TmRoomSetupService.factory.$inject = [ 'dataService' ];
export default TmRoomSetupService;