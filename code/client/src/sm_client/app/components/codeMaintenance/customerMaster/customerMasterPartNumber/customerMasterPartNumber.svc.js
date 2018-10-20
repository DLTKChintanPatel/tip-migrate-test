// LINT_TAG 7005E2D9C8C1C46C5AB227285F5DF5A818BBDCD4CE01F66DE0ECA0C7232F1241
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
