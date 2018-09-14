// LINT_TAG 79480717894D4AB81D99DCB63CEB49462C70B3201B75F0F59A688164363AAF46
'use strict';

class correctiveActionCodeListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new correctiveActionCodeListService( dataService );
    }
}

correctiveActionCodeListService.factory.$inject = [ 'dataService' ];
export default correctiveActionCodeListService;