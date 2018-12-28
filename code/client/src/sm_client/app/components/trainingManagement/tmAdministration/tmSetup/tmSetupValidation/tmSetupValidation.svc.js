'use strict';

class tmSetupValidationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new tmSetupValidationService( dataService );
    }
}

tmSetupValidationService.factory.$inject = [ 'dataService' ];
export default tmSetupValidationService;