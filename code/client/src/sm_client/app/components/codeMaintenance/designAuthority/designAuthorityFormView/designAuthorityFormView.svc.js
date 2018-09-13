// LINT_TAG 5ADB16A1BEE162742DBD96BAB48E235B6E0B4D7CC7A8075DA7B2920606A62553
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
