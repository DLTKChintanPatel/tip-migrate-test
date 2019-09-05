'use strict';

class supplierTypeFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new supplierTypeFormViewService( dataService );
    }
}

supplierTypeFormViewService.factory.$inject = [ 'dataService' ];
export default supplierTypeFormViewService;
