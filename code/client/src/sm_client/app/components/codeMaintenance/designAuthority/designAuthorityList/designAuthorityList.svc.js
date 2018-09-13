// LINT_TAG 56DCE479BFEA1181A1E47A7945B76DFAFE173561C74C2D1E5A3A303E47D36862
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