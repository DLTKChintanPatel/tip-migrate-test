// LINT_TAG 96E13B58180364E4C8243DB5358F2D0C183DAFA3AACE2C2FC7FA57FA5CFF910A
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
