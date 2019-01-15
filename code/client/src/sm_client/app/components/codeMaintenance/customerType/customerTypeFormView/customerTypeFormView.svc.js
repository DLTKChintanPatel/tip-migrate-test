// LINT_TAG CBA3F25A68CD81860BA291D1A8F96943323AA40BDA86F1C2BEE0F51D8CB112E8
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
