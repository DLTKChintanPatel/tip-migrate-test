// LINT_TAG D77E18EAB5DF5636545B6F2D9AF993F1FD10B1089A87946DF0149B74B4DAE39E
'use strict';
import $log from 'hlog';

class SampleMethodToSampleSizeQueryService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getFullSampleMethodListForCodeMaintenance(params) {
        return this.dataService.getFullSampleMethodListForCodeMaintenance(params).then(result => result.data);
    }

    static factory (dataService) {
        return new SampleMethodToSampleSizeQueryService(dataService);
    }
}

SampleMethodToSampleSizeQueryService.factory.$inject = [ 'dataService' ];
export default SampleMethodToSampleSizeQueryService;

