// LINT_TAG 1670E3D4C1E1C2B76D9F67EAB0255438C4D1A19B9110EC01B2D8DF73B19D61AF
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
