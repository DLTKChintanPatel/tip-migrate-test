// LINT_TAG D6520870FB2C57B35924A88DAAE08A1C442D4B6C9A15F403CD2350BE267665CD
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
