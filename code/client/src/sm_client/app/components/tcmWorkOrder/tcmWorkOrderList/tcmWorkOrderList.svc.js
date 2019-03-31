'use strict';

class TcmWorkOrderListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getTcmWorkOrderList(params) {
        return this.dataService.getTcmWorkOrderList(params)
            .then(result => result);
    }

    static factory( dataService ) {
        return new TcmWorkOrderListService( dataService );
    }
}

TcmWorkOrderListService.factory.$inject = ['dataService'];
export default TcmWorkOrderListService;