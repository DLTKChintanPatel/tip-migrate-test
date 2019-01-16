// LINT_TAG C4FEEF0ED68D3D2F025D1F9EA875DDEB5A84667E7CC6E427BF1E570CE81E4877
'use strict';

class CustomerTypeFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new CustomerTypeFormViewService( dataService );
    }
}

CustomerTypeFormViewService.factory.$inject = [ 'dataService' ];
export default CustomerTypeFormViewService;
