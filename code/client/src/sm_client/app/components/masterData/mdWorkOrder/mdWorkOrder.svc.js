'use strict';

class mdWorkOrderService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    

    static factory ( dataService ) {
        return new mdWorkOrderService( dataService );
    }
}

mdWorkOrderService.factory.$inject = [ 'dataService' ];
export default mdWorkOrderService;
