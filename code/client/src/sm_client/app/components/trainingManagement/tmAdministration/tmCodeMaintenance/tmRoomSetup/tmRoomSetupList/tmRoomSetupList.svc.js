// LINT_TAG 46338A7D887D232BAC75F5A665F3D5BFCEBDD4612850C14EE0B53393FA246D45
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