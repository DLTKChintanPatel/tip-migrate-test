// LINT_TAG 7F84B5607F415441B9A18CA53A636F125A8408A715BAB0EB8E648BFFA0A1A0CD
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