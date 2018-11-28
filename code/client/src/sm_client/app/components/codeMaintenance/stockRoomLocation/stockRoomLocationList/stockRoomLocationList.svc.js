// LINT_TAG F9D772D067904AFCEF38741F320A816FFE39D50A50C9485DC499EA9FFFC28B1D
'use strict';

class stockRoomLocationListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new stockRoomLocationListService( dataService );
    }
}

stockRoomLocationListService.factory.$inject = [ 'dataService' ];
export default stockRoomLocationListService;
