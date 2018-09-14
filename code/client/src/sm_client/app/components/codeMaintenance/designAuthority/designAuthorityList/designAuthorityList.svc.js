// LINT_TAG 25AFC19F7FBBC1FB12600A71FD8C5FFA185F58EAF636801CA314728EF804A007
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