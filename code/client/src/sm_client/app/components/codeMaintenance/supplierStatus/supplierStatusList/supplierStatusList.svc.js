'use strict';

class supplierStatusListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new supplierStatusListService( dataService );
    }
}

supplierStatusListService.factory.$inject = [ 'dataService' ];
export default supplierStatusListService;