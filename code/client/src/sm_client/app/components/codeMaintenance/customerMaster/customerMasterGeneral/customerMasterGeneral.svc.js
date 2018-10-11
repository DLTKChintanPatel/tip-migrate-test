// LINT_TAG FF4ACB7934EB750819E84753C6E2BBD83C7F7142A126246810001A3F0FDD23A4
'use strict';

class customerMasterGeneralService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new customerMasterGeneralService( dataService );
    }
}

customerMasterGeneralService.factory.$inject = [ 'dataService' ];
export default customerMasterGeneralService;
