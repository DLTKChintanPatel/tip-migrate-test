'use strict';

class repairOrderListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new repairOrderListService( dataService );
    }
}

repairOrderListService.factory.$inject = [ 'dataService' ];
export default repairOrderListService;