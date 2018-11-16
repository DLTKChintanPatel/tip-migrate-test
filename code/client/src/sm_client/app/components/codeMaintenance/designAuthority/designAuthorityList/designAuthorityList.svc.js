// LINT_TAG F4590C9961DCC0F4786B6C426DBCDB52167FD6B77002F8CE73D15969836DA66A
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