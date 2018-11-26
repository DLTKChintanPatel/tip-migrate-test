// LINT_TAG FB5B77DEB99B1528A363A9C32CA425430FEEBF3A45A9444A319ED849F80E9823
'use strict';

class stockRoomQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new stockRoomQueryService( dataService );
    }
}

stockRoomQueryService.factory.$inject = [ 'dataService' ]; 
export default stockRoomQueryService;
