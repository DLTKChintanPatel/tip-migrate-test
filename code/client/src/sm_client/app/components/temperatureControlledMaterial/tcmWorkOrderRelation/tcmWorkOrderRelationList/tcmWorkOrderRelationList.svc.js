'use strict';

class TcmWorkOrderRelationListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getTcmWorkOrderList(params) {
        return this.dataService.getTcmWorkOrderList(params)
            .then(result => result);
    }

    static factory( dataService ) {
        return new TcmWorkOrderRelationListService( dataService );
    }
}

TcmWorkOrderRelationListService.factory.$inject = ['dataService'];
export default TcmWorkOrderRelationListService;