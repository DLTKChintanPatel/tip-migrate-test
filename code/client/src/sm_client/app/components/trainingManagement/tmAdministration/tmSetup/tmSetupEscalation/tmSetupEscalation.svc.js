'use strict';

class tmSetupEscalationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new tmSetupEscalationService( dataService );
    }
}

tmSetupEscalationService.factory.$inject = [ 'dataService' ];
export default tmSetupEscalationService;