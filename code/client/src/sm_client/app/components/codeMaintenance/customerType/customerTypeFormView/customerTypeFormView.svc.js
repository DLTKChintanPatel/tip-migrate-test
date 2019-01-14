// LINT_TAG 777A625039C80FA5E26F42133AAF822494FCFC69E18151DE5F5BEF6480247026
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
