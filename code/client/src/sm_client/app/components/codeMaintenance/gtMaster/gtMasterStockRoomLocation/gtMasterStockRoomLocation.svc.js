// LINT_TAG 47FE41434790477BA254EE4E6A521B7796DEA6240A91C8A0575CE4D52A4C1295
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
