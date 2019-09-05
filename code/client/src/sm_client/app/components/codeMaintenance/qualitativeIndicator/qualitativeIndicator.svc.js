// LINT_TAG 4EEF7D44D9FBC93B624A210B8FF769E4B1E5590A82E1851EBD477EC64ABCE277
'use strict';

class qualitativeIndicatorService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new qualitativeIndicatorService( dataService );
    }
}

qualitativeIndicatorService.factory.$inject = [ 'dataService' ];
export default qualitativeIndicatorService;