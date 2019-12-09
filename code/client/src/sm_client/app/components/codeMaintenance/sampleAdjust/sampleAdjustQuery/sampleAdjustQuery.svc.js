// LINT_TAG 80191598BEADB4D8CEE6ED5733F21F0EA3C1146C4564D7B53506B6DC0501796F
'use strict';

class SampleAdjustQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getSampleAdjustList(params) {
        return this.dataService.getSampleAdjustList(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new SampleAdjustQueryService( dataService );
    }
}

SampleAdjustQueryService.factory.$inject = [ 'dataService' ];
export default SampleAdjustQueryService;