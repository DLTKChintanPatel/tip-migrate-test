'use strict';

class supplierTypeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new supplierTypeQueryService( dataService );
    }
}

supplierTypeQueryService.factory.$inject = [ 'dataService' ];
export default supplierTypeQueryService;