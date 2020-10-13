// LINT_TAG 66BCFF34EDF96EB183F6AB2DD12116430A595B3C6E476EBC39BFDE1E28F95864
'use strict';

class ApqIdentificationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new ApqIdentificationService( dataService );
    }
}

ApqIdentificationService.factory.$inject = [ 'dataService' ];
export default ApqIdentificationService;
