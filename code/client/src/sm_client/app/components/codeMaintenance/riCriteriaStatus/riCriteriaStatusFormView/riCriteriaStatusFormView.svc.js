// LINT_TAG F9F544383FA14FC96D9C01CD405A11B7E388C84CB9E6E7E580111C5A03B39F23
'use strict';

class RiCriteriaStatusFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new RiCriteriaStatusFormViewService( dataService );
    }
}

RiCriteriaStatusFormViewService.factory.$inject = [ 'dataService' ];
export default RiCriteriaStatusFormViewService;
