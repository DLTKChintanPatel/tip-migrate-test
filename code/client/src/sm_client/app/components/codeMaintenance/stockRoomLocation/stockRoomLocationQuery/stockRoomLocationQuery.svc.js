// LINT_TAG 87DD5A574F380DE08F335B4DC315E04CAFAF1393D4A3A39C81C4FB0CF41CDB00
'use strict';

class stockRoomLocationQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new stockRoomLocationQueryService( dataService );
    }
}

stockRoomLocationQueryService.factory.$inject = [ 'dataService' ];
export default stockRoomLocationQueryService;
