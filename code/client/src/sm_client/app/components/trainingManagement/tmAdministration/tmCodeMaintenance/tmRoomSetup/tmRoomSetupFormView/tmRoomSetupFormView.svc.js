// LINT_TAG A5EA17898F6CAAEC3D241D0205B109CD0427AA167C679D1928CA357FDFB8D093
'use strict';

class tmRoomSetupFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new tmRoomSetupFormViewService( dataService );
    }
}

tmRoomSetupFormViewService.factory.$inject = [ 'dataService' ];
export default tmRoomSetupFormViewService;
