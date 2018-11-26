// LINT_TAG 6AAF49304E02B536E7B3833528B9A98F95160AC03C4FCB4CF09A01D4C0F5FD6B
'use strict';

class stockRoomListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new stockRoomListService( dataService );
    }
}

stockRoomListService.factory.$inject = [ 'dataService' ];
export default stockRoomListService;
