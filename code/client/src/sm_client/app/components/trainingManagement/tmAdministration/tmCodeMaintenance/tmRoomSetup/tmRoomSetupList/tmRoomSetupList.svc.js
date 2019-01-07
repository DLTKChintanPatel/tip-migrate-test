// LINT_TAG D4A62E9D9D79E1B9BD572C52211DD5275C14174693BB2A5598F28FC273DE9308
'use strict';

class tmRoomSetupListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new tmRoomSetupListService( dataService );
    }
}

tmRoomSetupListService.factory.$inject = [ 'dataService' ];
export default tmRoomSetupListService;