'use strict';

class workOrderService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    getPreWOQueryData(request) {
        return this.dataService.getPreWOQueryData(request).then(result => result.data);
    }

    static factory ( dataService ) {
        return new workOrderService( dataService );
    }
}

workOrderService.factory.$inject = [ 'dataService' ];
export default workOrderService;
