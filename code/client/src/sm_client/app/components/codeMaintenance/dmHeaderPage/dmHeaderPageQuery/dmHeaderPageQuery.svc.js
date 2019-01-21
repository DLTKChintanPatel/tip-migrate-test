// LINT_TAG AE7F0A1B6CBA738B1D2A4F7A465D2E7E1B54FCFBBFCF1C29CB4C3E27F0C7014C
'use strict';

class dmHeaderPageQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new dmHeaderPageQueryService( dataService );
    }
}

dmHeaderPageQueryService.factory.$inject = [ 'dataService' ];
export default dmHeaderPageQueryService;