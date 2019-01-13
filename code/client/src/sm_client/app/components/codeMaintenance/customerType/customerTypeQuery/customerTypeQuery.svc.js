// LINT_TAG 31F63E1EC45E21CED65D654AEEDDFBAC8ECC8AC6093FC49E102CE49FFD027FCF
'use strict';

class CustomerTypeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getCustomerTypeList(params) {
        return this.dataService.getCustomerTypeList(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new CustomerTypeQueryService( dataService );
    }
}

CustomerTypeQueryService.factory.$inject = [ 'dataService' ];
export default CustomerTypeQueryService;