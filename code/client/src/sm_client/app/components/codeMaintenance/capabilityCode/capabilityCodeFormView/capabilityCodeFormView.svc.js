'use strict';

class capabilityCodeFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new capabilityCodeFormViewService( dataService );
    }
}

capabilityCodeFormViewService.factory.$inject = [ 'dataService' ];
export default capabilityCodeFormViewService;
