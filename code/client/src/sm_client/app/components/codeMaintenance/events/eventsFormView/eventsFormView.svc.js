// LINT_TAG 791B85F67FF3419290E0960D2C38BF4CF7D7779F7BF1D11AFE1AEF4353442E9E
'use strict';

class eventsFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new eventsFormViewService( dataService );
    }
}

eventsFormViewService.factory.$inject = [ 'dataService' ];
export default eventsFormViewService;
