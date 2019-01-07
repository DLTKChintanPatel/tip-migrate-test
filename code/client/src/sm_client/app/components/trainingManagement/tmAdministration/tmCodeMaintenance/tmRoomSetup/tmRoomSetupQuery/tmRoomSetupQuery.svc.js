// LINT_TAG B97F4493C53F6A7426F0F102D7B54492F9918C821CF7F7688F1A39DE2379EF9D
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