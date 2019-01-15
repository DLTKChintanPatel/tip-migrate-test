// LINT_TAG F1ABCE3CF675D4D8F42838ADC3E5DBDCB0FF398930D75351D2376251DF7C8FD6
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