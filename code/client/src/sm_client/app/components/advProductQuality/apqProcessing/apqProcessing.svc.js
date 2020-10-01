// LINT_TAG 34D4EE1797181B361BCB4934C0AB62F37B805101B03941EADD3B2F30F0F5230C
'use strict';

class ApqProcessingService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new ApqProcessingService( dataService );
    }
}

ApqProcessingService.factory.$inject = [ 'dataService' ];
export default ApqProcessingService;
