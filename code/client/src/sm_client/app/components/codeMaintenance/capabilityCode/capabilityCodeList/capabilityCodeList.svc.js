'use strict';

class capabilityCodeListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new capabilityCodeListService( dataService );
    }
}

capabilityCodeListService.factory.$inject = [ 'dataService' ];
export default capabilityCodeListService;