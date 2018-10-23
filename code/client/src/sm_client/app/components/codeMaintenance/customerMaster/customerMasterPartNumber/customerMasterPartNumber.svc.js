// LINT_TAG F3F54B089094A26316F6D457F9A8B2EFF20B9DBACDBE803F6AA296EC1B4C0989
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
