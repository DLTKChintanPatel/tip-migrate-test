// LINT_TAG 791B85F67FF3419290E0960D2C38BF4CF7D7779F7BF1D11AFE1AEF4353442E9E
'use strict';

class failureModeFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new failureModeFormViewService( dataService );
    }
}

failureModeFormViewService.factory.$inject = [ 'dataService' ];
export default failureModeFormViewService;
