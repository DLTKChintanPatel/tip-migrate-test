// LINT_TAG D75BE54AEC429D141F7760D2BE92DD6BBDA41FEA9FBFF4FE8DBFF2D4EFFDA1E
'use strict';

class designAuthorityListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new designAuthorityListService( dataService );
    }
}

designAuthorityListService.factory.$inject = [ 'dataService' ];
export default designAuthorityListService;