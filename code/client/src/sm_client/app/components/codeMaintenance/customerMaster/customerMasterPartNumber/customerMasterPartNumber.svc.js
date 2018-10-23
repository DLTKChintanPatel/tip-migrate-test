// LINT_TAG C5F1E789F1035CBC23D5B50383C1C10F130375B65AD64B19DB7490C8E0FB3326
'use strict';

class customerMasterPartNumberService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new customerMasterPartNumberService( dataService );
    }
}

customerMasterPartNumberService.factory.$inject = [ 'dataService' ];
export default customerMasterPartNumberService;
