// LINT_TAG 66322A92E2992135406C57B593916A5A4CBB0B2B3C70D517D6923FA01CAA1B85
'use strict';

class CustomerTypeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getCustomerTypeList(params) {
        return this.dataService.getChCustomerTypeList(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new CustomerTypeQueryService( dataService );
    }
}

CustomerTypeQueryService.factory.$inject = [ 'dataService' ];
export default CustomerTypeQueryService;