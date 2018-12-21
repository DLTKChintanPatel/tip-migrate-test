// LINT_TAG 10978FDC13F647B28802320F07C447090866F22F9A8C447CE25AFE0F5B1E5ABF
'use strict';

class keyWordFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new keyWordFormViewService( dataService );
    }
}

keyWordFormViewService.factory.$inject = [ 'dataService' ];
export default keyWordFormViewService;


