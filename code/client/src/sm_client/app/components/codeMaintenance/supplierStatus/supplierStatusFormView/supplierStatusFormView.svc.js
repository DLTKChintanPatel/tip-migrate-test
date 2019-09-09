'use strict';

class supplierStatusFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new supplierStatusFormViewService( dataService );
    }
}

supplierStatusFormViewService.factory.$inject = [ 'dataService' ];
export default supplierStatusFormViewService;
