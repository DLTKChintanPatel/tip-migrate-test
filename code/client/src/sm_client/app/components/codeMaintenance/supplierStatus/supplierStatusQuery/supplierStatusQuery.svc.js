'use strict';

class supplierStatusQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new supplierStatusQueryService( dataService );
    }
}

supplierStatusQueryService.factory.$inject = [ 'dataService' ];
export default supplierStatusQueryService;