// LINT_TAG 55CD46FDFCB1760811859D4DD38A62F8324A2CA6EBDC92B55FE13EE33C858885
'use strict';

class partGroupQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new partGroupQueryService( dataService );
    }
}

partGroupQueryService.factory.$inject = [ 'dataService' ];
export default partGroupQueryService;
