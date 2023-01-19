'use strict';

class TcmWorkOrderRelationListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getTcmWorkOrderRelationList(params) {
        return this.dataService.getTcmWorkOrderRelationList(params)
            .then(result => result.data);
    }

    static factory( dataService ) {
        return new TcmWorkOrderRelationListService( dataService );
    }
}

TcmWorkOrderRelationListService.factory.$inject = ['dataService'];
export default TcmWorkOrderRelationListService;