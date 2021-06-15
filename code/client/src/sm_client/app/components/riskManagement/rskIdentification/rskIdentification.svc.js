'use strict';

class RskIdentificationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new RskIdentificationService( dataService );
    }
}

RskIdentificationService.factory.$inject = [ 'dataService' ];
export default RskIdentificationService;
