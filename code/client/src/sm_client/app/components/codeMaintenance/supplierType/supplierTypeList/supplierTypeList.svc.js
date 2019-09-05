'use strict';

class supplierTypeListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new supplierTypeListService( dataService );
    }
}

supplierTypeListService.factory.$inject = [ 'dataService' ];
export default supplierTypeListService;