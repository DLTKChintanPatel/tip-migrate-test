// LINT_TAG 6A912147ADD8E2C3087913E26B4BCC2C6431682D35C162631C9308252185F469
'use strict';

class customerMasterQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new customerMasterQueryService( dataService );
    }
}

customerMasterQueryService.factory.$inject = [ 'dataService' ];
export default customerMasterQueryService;