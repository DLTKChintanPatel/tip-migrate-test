// LINT_TAG D8B1ECDD9614794031F340C762F89413990F3DC43570631D3B6FBBEF5C2CFC99
'use strict';

class currentBusinessUnitService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    

    static factory ( dataService ) {
        return new currentBusinessUnitService( dataService );
    }
}

currentBusinessUnitService.factory.$inject = [ 'dataService' ];
export default currentBusinessUnitService;
