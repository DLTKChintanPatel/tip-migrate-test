'use strict';

class causeCodeListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new causeCodeListService( dataService );
    }
}

causeCodeListService.factory.$inject = [ 'dataService' ];
export default causeCodeListService;