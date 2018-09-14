// LINT_TAG DF925A4239A0483F3BF7BDB94F113B2A1DAADD8CEFFB7BA5631FCC71AB484C0E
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
