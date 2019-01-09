// LINT_TAG C4E313AB17FBC7C48DBE100EDB2D58D4433F845DE5A29923BF4FB6E22F4E3AD3
'use strict';

class tmRoomSetupQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new tmRoomSetupQueryService( dataService );
    }
}

tmRoomSetupQueryService.factory.$inject = [ 'dataService' ];
export default tmRoomSetupQueryService;