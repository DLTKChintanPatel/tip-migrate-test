// LINT_TAG D396BA71151B2F20EA9AAD5341ED24F6A9E13E9BF1D8D8B5B87EC94AAB8366F5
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
