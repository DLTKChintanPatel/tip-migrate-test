'use strict';

class correctiveActionCodeFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new correctiveActionCodeFormViewService( dataService );
    }
}

correctiveActionCodeFormViewService.factory.$inject = [ 'dataService' ];
export default correctiveActionCodeFormViewService;