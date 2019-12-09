// LINT_TAG 141782FE9E8A4F356F3BD081D4E114C04E25D3629867C8E77B0A44CCB52E8DEF
'use strict';

class SampleAdjustService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new SampleAdjustService( dataService );
    }
}

SampleAdjustService.factory.$inject = [ 'dataService' ];
export default SampleAdjustService;