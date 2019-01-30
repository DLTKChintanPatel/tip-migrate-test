'use strict';

class repairOrderQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new repairOrderQueryService( dataService );
    }
}

repairOrderQueryService.factory.$inject = [ 'dataService' ];
export default repairOrderQueryService;