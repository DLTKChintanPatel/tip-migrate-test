// LINT_TAG EA5D7C83D7F706E3C3DB4961392D83257F238CBA9EEF8D17F78CDE0ABBDFD050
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
