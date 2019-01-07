// LINT_TAG 4423B4D67848CFAD5AE3A4B7A769B19DA30F42D792B75FF31B5FB90D6AD8146E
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