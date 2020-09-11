// LINT_TAG EADC0C9AD78CEE246E798DA317BAC6064A90431F92EBD85B69F1F513F7F95BA9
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
