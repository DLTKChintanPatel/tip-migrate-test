// LINT_TAG 1ACB86B517287742A685911D4747F3A83D64A7EA3641B2713207724674598266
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