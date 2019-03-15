// LINT_TAG D18F84C5B32FE184B3998ECC12D678D4E1851D6A8CFD626A095181C9F5149584
'use strict';

class traceElementStatusFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getTraceElementStatusHistory(request) {
        return this.dataService.getTraceElementStatusHistory(request).then(result => result.data);
    }

    static factory ( dataService ) {
        return new traceElementStatusFormViewService( dataService );
    }
}

traceElementStatusFormViewService.factory.$inject = [ 'dataService' ];
export default traceElementStatusFormViewService;
