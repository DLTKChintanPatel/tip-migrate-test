// LINT_TAG 63AE79441B19C0757CC47646E8718ED841315303D40F18A5C21B51BC3DF88B03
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
