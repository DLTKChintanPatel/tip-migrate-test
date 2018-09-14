// LINT_TAG 851CFDE60ACBE8F8B4400D7454285D9B514BF9650EF7191C897704500DFE277F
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