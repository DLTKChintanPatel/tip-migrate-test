'use strict';

class workOrderService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    

    static factory ( dataService ) {
        return new workOrderService( dataService );
    }
}

workOrderService.factory.$inject = [ 'dataService' ];
export default workOrderService;
