// LINT_TAG 42307DFAC22198EFD16933EC83D186A0855320CEDC04EA5FCE2E4E3E6D49505B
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