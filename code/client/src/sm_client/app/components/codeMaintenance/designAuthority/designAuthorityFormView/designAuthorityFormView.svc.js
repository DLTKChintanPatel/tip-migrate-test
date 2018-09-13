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
