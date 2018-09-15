// LINT_TAG A055B4683F73910CB599BEE593D32015FF6483EE5428C4E7F224937607B7A650
'use strict';

class designAuthorityFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new designAuthorityFormViewService( dataService );
    }
}

designAuthorityFormViewService.factory.$inject = [ 'dataService' ];
export default designAuthorityFormViewService;
