// LINT_TAG AC74C191A7C282E9747F87E2C652AEAD5AFC13A7A726B56966EBEB8AE197310B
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