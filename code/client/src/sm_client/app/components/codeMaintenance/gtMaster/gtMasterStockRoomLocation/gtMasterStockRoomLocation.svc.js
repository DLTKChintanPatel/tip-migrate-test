// LINT_TAG 3D5F7D9D7490C5FE4D2A11168118B2A6ADE7947E68A7EAF52C246855D5EF1AF
'use strict';

class gtMasterStockRoomLocationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new gtMasterStockRoomLocationService(dataService);
    }
}
gtMasterStockRoomLocationService.factory.$inject = [ 'dataService' ];
export default gtMasterStockRoomLocationService;
